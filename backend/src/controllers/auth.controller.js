const { errorResponse, successResponse } = require("../util/response");
const User = require("../models/user.model");
const {
  verifyMail,
  accountCreationMail,
  chefApplicationMail,
  chefVerificationMail,
} = require("../helper/sendMail");
const { generateNumOTP } = require("../helper/generateOTP");
const JWT = require("jsonwebtoken");
const { Tokens, NODE_ENV } = require("../constants");
const { logUserActivity } = require("../helper/logUserActivity");
const { startSession } = require("../helper/common");
const AuditLog = require("../models/auditLog.model");
const Request = require("../models/deleteRequest.model");

const isProd = () => (NODE_ENV || "").trim() === "production";

const getCookieOptions = () => ({
  httpOnly: true,
  secure: isProd(),
  sameSite: isProd() ? "none" : "lax",
  path: "/",
});

const sanitizeUser = (userDoc) => {
  const safe = userDoc?.toObject ? userDoc.toObject() : { ...userDoc };
  delete safe.password;
  delete safe.refreshToken;
  delete safe.accessToken;
  delete safe.verificationCode;
  delete safe.verificationExpiry;
  delete safe.webToken;
  return safe;
};

const safeSendMail = async (fn, payload, devNote = "") => {
  try {
    await fn(payload);
    return true;
  } catch (err) {
    console.error("⚠️ Email sending failed:", err.message);
    if (!isProd() && devNote) {
      console.log(`📧 [DEV FALLBACK] ${devNote}`);
    }
    return false;
  }
};

exports.localRegister = async (req, res, next) => {
  const session = await startSession();

  try {
    const {
      username,
      email,
      password = "",
      role = "USER",
      fullName,
    } = req.body;

    const cleanEmail = email?.toLowerCase().trim();
    const cleanUsername = username?.toLowerCase().trim();
    const cleanFullName = fullName?.trim();

    if (!cleanUsername || !cleanEmail || !cleanFullName || !password) {
      await session.abortTransaction();
      return errorResponse(res, "All fields are required.", 400);
    }

    const existingEmail = await User.findOne({ email: cleanEmail }).session(session);
    if (existingEmail && existingEmail.isVerified) {
      await session.abortTransaction();
      return errorResponse(res, "An account with this email already exists.", 400);
    }

    const existingUsername = await User.findOne({
      username: cleanUsername,
      ...(existingEmail ? { _id: { $ne: existingEmail._id } } : {}),
    }).session(session);
    if (existingUsername) {
      await session.abortTransaction();
      return errorResponse(res, "Username is already taken.", 400);
    }

    const normalizedRole = String(role || "USER").toUpperCase();
    const isChef = normalizedRole === "CHEF";

    let chefProfile;
    if (isChef) {
      const { experienceYears, specialization, certifications } = req.body;
      if (
        experienceYears === undefined ||
        experienceYears === null ||
        !Array.isArray(specialization) ||
        specialization.length === 0 ||
        !Array.isArray(certifications) ||
        certifications.length === 0
      ) {
        await session.abortTransaction();
        return errorResponse(res, "All chef profile fields are required.", 400);
      }

      chefProfile = {
        experienceYears: Number(experienceYears),
        specialization,
        certifications,
      };
    }

    const verificationCode = generateNumOTP(6);
    const verificationExpiry = new Date(Date.now() + 10 * 60 * 1000);
    const webToken = JWT.sign(
      { email: cleanEmail, verificationCode },
      Tokens.webToken,
      { expiresIn: Tokens.webTokenExpiry || "15m" }
    );

    let userDoc;
    if (existingEmail && !existingEmail.isVerified) {
      // Allow re-registering an unverified account with a fresh OTP
      existingEmail.username = cleanUsername;
      existingEmail.fullName = cleanFullName;
      existingEmail.password = password;
      existingEmail.role = isChef ? "CHEF" : "USER";
      existingEmail.isChefApproved = false;
      existingEmail.chefAppliedAt = isChef ? new Date() : null;
      if (isChef) existingEmail.chefProfile = chefProfile;
      existingEmail.verificationCode = verificationCode;
      existingEmail.verificationExpiry = verificationExpiry;
      existingEmail.webToken = webToken;
      await existingEmail.save({ session });
      userDoc = existingEmail;
    } else {
      const insertData = {
        username: cleanUsername,
        email: cleanEmail,
        password,
        fullName: cleanFullName,
        role: isChef ? "CHEF" : "USER",
        isChefApproved: false,
        chefAppliedAt: isChef ? new Date() : null,
        verificationCode,
        verificationExpiry,
        webToken,
        ...(isChef ? { chefProfile } : {}),
      };
      const [created] = await User.create([insertData], { session });
      userDoc = created;
    }

    await AuditLog.create(
      [
        {
          action: isChef
            ? "CHEF_REGISTERED_PENDING_APPROVAL"
            : "USER_REGISTERED",
          performedBy: userDoc._id,
          targetId: userDoc._id,
          targetType: isChef ? "CHEF" : "USER",
        },
      ],
      { session }
    );

    await session.commitTransaction();

    // Send emails outside transaction so SMTP errors don't roll back the account
    const mailSent = await safeSendMail(
      verifyMail,
      {
        username: userDoc.username,
        email: userDoc.email,
        verificationCode,
        webToken,
        purpose: "REGISTER",
      },
      `OTP for ${userDoc.email}: ${verificationCode}`
    );

    if (isChef) {
      await safeSendMail(chefApplicationMail, {
        username: userDoc.username,
        email: userDoc.email,
      });
    }

    try {
      await logUserActivity(userDoc._id, "REGISTER", req);
    } catch (logErr) {
      console.error("Activity log warning:", logErr.message);
    }

    const baseMsg = isChef
      ? "Chef registered. Please verify your email (admin approval pending)."
      : "User registered. Please verify your email.";

    return successResponse(
      res,
      mailSent
        ? baseMsg
        : `${baseMsg} (Email delivery delayed — check server console in dev mode.)`,
      sanitizeUser(userDoc)
    );
  } catch (error) {
    await session.abortTransaction();
    next(error);
  } finally {
    session.endSession();
  }
};

exports.verifyMail = async (req, res, next) => {
  const session = await startSession();

  try {
    const { email, token, otp } = req.body;
    const cleanEmail = email?.toLowerCase().trim();

    if (!cleanEmail) {
      await session.abortTransaction();
      return errorResponse(res, "Email is required.", 400);
    }
    if (!token && !otp) {
      await session.abortTransaction();
      return errorResponse(res, "Verification token or OTP is required.", 400);
    }

    const user = await User.findOne({ email: cleanEmail }).session(session);
    if (!user) {
      await session.abortTransaction();
      return errorResponse(res, "User not found.", 404);
    }

    if (user.isVerified) {
      await session.abortTransaction();
      return errorResponse(res, "Email already verified.", 400);
    }

    if (token) {
      try {
        const decoded = JWT.verify(token, Tokens.webToken);
        if (decoded.email?.toLowerCase() !== user.email.toLowerCase()) {
          await session.abortTransaction();
          return errorResponse(res, "Token does not match user.", 401);
        }
      } catch {
        await session.abortTransaction();
        return errorResponse(res, "Invalid or expired verification token.", 401);
      }
    }

    if (otp !== undefined && otp !== null && String(otp).trim() !== "") {
      if (String(user.verificationCode) !== String(otp).trim()) {
        await session.abortTransaction();
        return errorResponse(res, "Invalid OTP.", 401);
      }
    }

    if (
      user.verificationExpiry &&
      new Date(user.verificationExpiry).getTime() < Date.now()
    ) {
      await session.abortTransaction();
      return errorResponse(res, "Verification code expired.", 410);
    }

    user.isVerified = true;
    user.verificationCode = null;
    user.verificationExpiry = null;
    user.webToken = null;
    await user.save({ session });

    if (user.role === "CHEF") {
      const existingReq = await Request.findOne({
        itemId: user._id,
        itemType: "CHEF",
        status: "PENDING",
      }).session(session);

      if (!existingReq) {
        await Request.create(
          [
            {
              itemId: user._id,
              itemType: "CHEF",
              reason: "Requested for approval of being a Chef",
              requestedBy: user._id,
            },
          ],
          { session }
        );
      }
    }

    await AuditLog.create(
      [
        {
          action: "EMAIL_VERIFIED",
          performedBy: user._id,
          targetId: user._id,
          targetType: user.role === "CHEF" ? "CHEF" : "USER",
        },
      ],
      { session }
    );

    await session.commitTransaction();

    try {
      await logUserActivity(user._id, "EMAIL_VERIFIED", req);
    } catch (logErr) {
      console.error("Activity log warning:", logErr.message);
    }

    if (user.role === "CHEF") {
      await safeSendMail(chefVerificationMail, {
        username: user.username,
        email: user.email,
      });
    } else {
      await safeSendMail(accountCreationMail, {
        username: user.username,
        email: user.email,
      });
    }

    return successResponse(res, "Email verified successfully.");
  } catch (error) {
    await session.abortTransaction();
    next(error);
  } finally {
    session.endSession();
  }
};

exports.localLogin = async (req, res, next) => {
  try {
    const { username, password } = req.body;
    const identifier = username?.toLowerCase().trim();

    if (!identifier || !password) {
      return errorResponse(res, "Username/email and password are required.", 400);
    }

    const user = await User.findOne({
      $or: [{ email: identifier }, { username: identifier }],
    });

    if (!user || user.isDeleted) {
      return errorResponse(res, "User does not exist.", 404);
    }
    if (!user.isVerified) {
      return errorResponse(res, "Please verify your email before signing in.", 400);
    }
    if (user.isBlocked) {
      return errorResponse(res, "Your account is blocked by admin.", 403);
    }
    if (user.role === "CHEF" && !user.isChefApproved) {
      return errorResponse(
        res,
        "Chef approval pending. Please wait for admin approval.",
        403
      );
    }

    const isCorrect = await user.isPasswordCorrect(password);
    if (!isCorrect) {
      return errorResponse(res, "Invalid credentials.", 401);
    }

    const accessToken = user.generateAccessToken();
    const refreshToken = user.generateRefreshToken();

    user.refreshToken = refreshToken;
    user.lastLoginAt = new Date();
    await user.save({ validateBeforeSave: false });

    try {
      await AuditLog.create({
        action: "USER_LOGIN",
        performedBy: user._id,
        targetId: user._id,
        targetType: "USER",
      });
    } catch (logErr) {
      console.error("Login audit warning:", logErr.message);
    }

    res.cookie("refreshToken", refreshToken, getCookieOptions());

    return successResponse(res, "Login successful", {
      accessToken,
      user: sanitizeUser(user),
    });
  } catch (error) {
    next(error);
  }
};

exports.refreshToken = async (req, res, next) => {
  try {
    const token = req.cookies?.refreshToken;
    if (!token) return errorResponse(res, "No refresh token", 401);

    let payload;
    try {
      payload = JWT.verify(token, Tokens.refreshToken);
    } catch {
      return errorResponse(res, "Invalid or expired refresh token", 401);
    }

    const user = await User.findOne({
      _id: payload.id,
      refreshToken: token,
    });

    if (!user || user.isBlocked || user.isDeleted) {
      return errorResponse(res, "Invalid refresh token", 401);
    }

    const newAccessToken = user.generateAccessToken();
    const newRefreshToken = user.generateRefreshToken();

    user.refreshToken = newRefreshToken;
    await user.save({ validateBeforeSave: false });

    res.cookie("refreshToken", newRefreshToken, getCookieOptions());

    return successResponse(res, "Token refreshed", {
      accessToken: newAccessToken,
      user: sanitizeUser(user),
    });
  } catch (error) {
    next(error);
  }
};

exports.logout = async (req, res, next) => {
  try {
    if (req.cookies?.refreshToken) {
      await User.updateOne(
        { refreshToken: req.cookies.refreshToken },
        { $set: { refreshToken: null } }
      );
    }

    res.clearCookie("refreshToken", getCookieOptions());

    return successResponse(res, "Logout successful");
  } catch (error) {
    next(error);
  }
};

exports.requestEmailChange = async (req, res, next) => {
  try {
    const userId = req.user._id;
    const cleanEmail = req.body.newEmail?.toLowerCase().trim();

    if (!cleanEmail) {
      return errorResponse(res, "New email is required.", 400);
    }

    const user = await User.findById(userId);
    if (!user) return errorResponse(res, "User not found", 404);

    const emailExist = await User.findOne({ email: cleanEmail });
    if (emailExist) return errorResponse(res, "Email already in use", 400);

    const verificationCode = generateNumOTP(6);
    const verificationExpiry = new Date(Date.now() + 5 * 60 * 1000);

    user.emailChange = {
      newEmail: cleanEmail,
      verificationCode,
      verificationExpiry,
    };
    await user.save();

    await safeSendMail(
      verifyMail,
      {
        username: user.username,
        email: cleanEmail,
        verificationCode,
        purpose: "EMAIL_CHANGE",
      },
      `Email-change OTP for ${cleanEmail}: ${verificationCode}`
    );

    try {
      await logUserActivity(user._id, "EMAIL_CHANGE_REQUESTED", req);
    } catch (logErr) {
      console.error("Activity log warning:", logErr.message);
    }

    return successResponse(res, "OTP sent to new email. Please verify.");
  } catch (error) {
    next(error);
  }
};

exports.verifyEmailChange = async (req, res, next) => {
  try {
    const userId = req.user._id;
    const { otp } = req.body;

    const user = await User.findById(userId);
    if (!user) return errorResponse(res, "User not found", 404);
    if (!user.emailChange?.newEmail) {
      return errorResponse(res, "No email change request found", 400);
    }

    if (Date.now() > new Date(user.emailChange.verificationExpiry).getTime()) {
      return errorResponse(res, "OTP expired", 400);
    }

    if (String(user.emailChange.verificationCode) !== String(otp).trim()) {
      return errorResponse(res, "Invalid OTP", 400);
    }

    user.email = user.emailChange.newEmail;
    user.emailChange = undefined;
    user.isVerified = true;
    await user.save();

    try {
      await logUserActivity(user._id, "EMAIL_CHANGED", req);
    } catch (logErr) {
      console.error("Activity log warning:", logErr.message);
    }

    return successResponse(res, "Email updated successfully", sanitizeUser(user));
  } catch (error) {
    next(error);
  }
};
