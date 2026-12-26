const mongoose = require("mongoose");
const Recipe = require("../models/recipe.model");
const RecipeComment = require("../models/comment.model");
const Tag = require("../models/tag.model");
const User = require("../models/user.model");
const { cloudinaryDelete } = require("../util/cloudinary");

const supportsTransactions = () => {
  const topologyType =
    mongoose.connection?.getClient()?.topology?.description?.type || "";
  return [
    "ReplicaSetWithPrimary",
    "ReplicaSetNoPrimary",
    "Sharded",
    "LoadBalanced",
  ].includes(topologyType);
};

// Works on BOTH MongoDB Atlas (replica set) AND local standalone MongoDB!
const startSession = async () => {
  const session = await mongoose.startSession();
  const useTx = supportsTransactions();

  if (useTx) {
    session.startTransaction();
  }

  const origCommit = session.commitTransaction.bind(session);
  const origAbort = session.abortTransaction.bind(session);

  session.commitTransaction = async () => {
    if (useTx && session.inTransaction()) {
      return origCommit();
    }
  };

  session.abortTransaction = async () => {
    if (useTx && session.inTransaction()) {
      return origAbort();
    }
  };

  return session;
};

const ensureOwnerOrAdmin = (recipe, user) => {
  const role = user?.role?.toUpperCase();
  if (
    recipe.author.toString() !== user._id.toString() &&
    !["ADMIN", "SUPERADMIN"].includes(role)
  ) {
    throw new Error("NOT_AUTHORIZED");
  }
};

const permanentlyDeleteRecipeInternal = async (recipe, session) => {
  if (recipe.dishImage?.public_id) {
    await cloudinaryDelete(recipe.dishImage.public_id, "image");
  }

  if (recipe.dishVideo?.public_id) {
    await cloudinaryDelete(recipe.dishVideo.public_id, "video");
  }

  for (const d of recipe.directions || []) {
    if (d.stepImage?.public_id) {
      await cloudinaryDelete(d.stepImage.public_id, "image");
    }
    if (d.stepVideo?.public_id) {
      await cloudinaryDelete(d.stepVideo.public_id, "video");
    }
  }

  await RecipeComment.deleteMany({ recipeId: recipe._id }).session(session);

  await User.updateMany(
    { savedRecipes: recipe._id },
    { $pull: { savedRecipes: recipe._id, likedRecipes: recipe._id } }
  ).session(session);

  for (const tag of recipe.tags || []) {
    await Tag.updateOne(
      { name: tag.toLowerCase() },
      { $inc: { count: -1 } }
    ).session(session);
  }

  await Recipe.findByIdAndDelete(recipe._id).session(session);
};

module.exports = {
  startSession,
  ensureOwnerOrAdmin,
  permanentlyDeleteRecipeInternal,
};
