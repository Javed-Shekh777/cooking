const SchemaName = {
    user: "User",
    userLog: "UserLog",
    recipe: "Recipe",
    recipeLike: "RecipeLike",
    tag: "Tag",
    recipeCategory: "recipeCategory",
    contact: "Contact",
    replpy: "Reply",
    recipeComment: "RecipeComment",
    deleteRequest: "DeleteRequest",
    auditLog: "auditLog"
};

const ROLES = ["SUPERADMIN", "ADMIN", "CHEF", "MODERATOR", "USER"];
const FRONTEND_URL = process.env.FRONTEND;
const NODE_ENV = (process.env.NODE_ENV || "development").trim();

const cloudinaryFolderNames = {
    profile: `${process.env.CLOUDINARY_FOLDER_NAME}/profiles`,
    videos: `${process.env.CLOUDINARY_FOLDER_NAME}/videos`,
    images: `${process.env.CLOUDINARY_FOLDER_NAME}/images`,
};

const cloudinaryConfig = {
    cloud_name: process.env.CLOUDINARY_NAME,
    api_key: process.env.CLOUDINARY_API_KEY,
    api_secret: process.env.CLOUDINARY_API_SECRET,
    secure: true,
}
// DB_URL=mongodb+srv://mdjavedshekh1210:javed1210@cluster1.jt6wkhm.mongodb.net/cooking?retryWrites=true&w=majority&appName=AtlasApp

const SALT = parseInt(process.env.SALT);
const dbUrl = (process.env.DB_URL || "").trim().replace(/\/+$/, "");
const dbName = (process.env.DATABASE || "cooking").trim();

const MONGODB_URL = dbUrl.includes("?")
    ? dbUrl
    : dbUrl.startsWith("mongodb+srv://")
    ? `${dbUrl}/${dbName}?retryWrites=true&w=majority&appName=AtlasApp`
    : `${dbUrl}/${dbName}`;

const PORT = (process.env.PORT || "8080").trim();

const allowedOrigins = [
    process.env.FRONTEND,
    "http://localhost:5173",
    "http://127.0.0.1:5173",
    "https://cookify-ruby-eight.vercel.app",
    "http://10.75.250.127:5173",
];

// const allowedOrigins = ["http://localhost:5173","https://cookify-ruby-eight.vercel.app","http://10.75.250.127:5173",process.env.FRONTEND];
const Tokens = {
    acessToken: process.env.ACCESS_TOKEN,
    accessTokenExpiry: process.env.ACCESS_TOKEN_EXPIRY,
    refreshToken: process.env.REFRESH_TOKEN,
    refreshTokenExpiry: process.env.REFRESH_TOKEN_EXPIRY,
    webToken: process.env.WEB_TOKEN,
    webTokenExpiry: process.env.WEB_TOKEN_EXPIRY
};

const mailOptions = {
    username: process.env.AUTH_EMAIL,
    userKey: process.env.AUTH_KEY,
    ownerName: process.env.OWNER_NAME,
    ownerEmail: process.env.OWNER_EMAIL
};

module.exports = { SchemaName, SALT, Tokens, MONGODB_URL, PORT, allowedOrigins, mailOptions, cloudinaryFolderNames, cloudinaryConfig, ROLES, FRONTEND_URL, NODE_ENV };