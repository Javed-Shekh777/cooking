require("dotenv").config();
const mongoose = require("mongoose");
const { MONGODB_URL } = require("../constants");
const User = require("../models/user.model");
const Category = require("../models/category.model");
const Tag = require("../models/tag.model");
const Recipe = require("../models/recipe.model");
const RecipeComment = require("../models/comment.model");
const DeleteRequest = require("../models/deleteRequest.model");
const AuditLog = require("../models/auditLog.model");

const daysAgo = (n) => {
  const d = new Date();
  d.setDate(d.getDate() - n);
  return d;
};

const demoUsers = [
  {
    fullName: "System Administrator",
    username: "admin_cookify",
    email: "admin@cookify.demo",
    password: "Admin@123",
    role: "ADMIN",
    isVerified: true,
    bio: "Managing Cookify platform quality, chefs, and moderation.",
    location: "Lucknow, India",
    profileImage: { url: "/profile/Ellipse 2 (1).jpg", publicId: "" },
  },
  {
    fullName: "Super Admin",
    username: "super_admin",
    email: "superadmin@cookify.demo",
    password: "Super@123",
    role: "SUPERADMIN",
    isVerified: true,
    bio: "Lead platform administrator with full system governance.",
    location: "Barabanki, India",
    profileImage: { url: "/profile/Ellipse 2 (3).jpg", publicId: "" },
  },
  {
    fullName: "Chef Rahul Kapoor",
    username: "chef_rahul",
    email: "chef.rahul@cookify.demo",
    password: "Chef@123",
    role: "CHEF",
    isVerified: true,
    isChefApproved: true,
    chefApprovedAt: daysAgo(15),
    bio: "North Indian & grill specialist sharing restaurant-style home recipes.",
    location: "Delhi, India",
    profileImage: { url: "/profile/male-chef.jpg", publicId: "" },
    chefProfile: {
      experienceYears: 8,
      specialization: ["Indian", "Italian"],
      certifications: ["Diploma in Culinary Arts", "Food Safety & Hygiene"],
    },
  },
  {
    fullName: "Chef Anjali Verma",
    username: "chef_anjali",
    email: "chef.anjali@cookify.demo",
    password: "Chef@123",
    role: "CHEF",
    isVerified: true,
    isChefApproved: true,
    chefApprovedAt: daysAgo(10),
    bio: "Pastry chef & healthy breakfast developer passionate about balanced meals.",
    location: "Mumbai, India",
    profileImage: { url: "/profile/Ellipse 2 (4).jpg", publicId: "" },
    chefProfile: {
      experienceYears: 6,
      specialization: ["French", "Mediterranean"],
      certifications: ["Professional Chef Training"],
    },
  },
  {
    fullName: "Chef Vikram Singh",
    username: "chef_vikram",
    email: "chef.pending@cookify.demo",
    password: "Chef@123",
    role: "CHEF",
    isVerified: true,
    isChefApproved: false,
    chefAppliedAt: daysAgo(1),
    bio: "Aspiring chef specializing in Chinese & fusion street food.",
    location: "Jaipur, India",
    profileImage: { url: "/profile/Ellipse 2 (5).jpg", publicId: "" },
    chefProfile: {
      experienceYears: 4,
      specialization: ["Chinese", "Fusion"],
      certifications: ["Catering"],
    },
  },
  {
    fullName: "Neha Sharma",
    username: "mod_neha",
    email: "mod@cookify.demo",
    password: "Mod@123",
    role: "MODERATOR",
    isVerified: true,
    bio: "Community moderator keeping comments friendly and helpful.",
    location: "Pune, India",
    profileImage: { url: "/profile/Ellipse 2 (5).jpg", publicId: "" },
  },
  {
    fullName: "Demo Food Lover",
    username: "demo_user",
    email: "user@cookify.demo",
    password: "User@123",
    role: "USER",
    isVerified: true,
    bio: "College student exploring quick 30-minute homemade recipes.",
    location: "Barabanki, India",
    profileImage: { url: "/profile/user.jpg", publicId: "" },
  },
  {
    fullName: "Priya Nair",
    username: "priya_food",
    email: "priya@cookify.demo",
    password: "User@123",
    role: "USER",
    isVerified: true,
    bio: "Weekend baker and fan of South Indian comfort food.",
    location: "Bengaluru, India",
    profileImage: { url: "/profile/Ellipse 2 (1).jpg", publicId: "" },
  },
];

const demoCategories = [
  {
    name: "breakfast",
    description: "Quick energizing mornings — pancakes, dosas, parathas & more.",
    icon: "🍳",
    categoryImage: { url: "/category/image 25.jpg", public_id: "" },
  },
  {
    name: "vegan",
    description: "Fresh plant-based bowls, crisp salads, and wholesome curries.",
    icon: "🥗",
    categoryImage: { url: "/category/image 20.jpg", public_id: "" },
  },
  {
    name: "meat",
    description: "Savory grills, juicy burgers, aromatic biryanis, and hearty mains.",
    icon: "🍖",
    categoryImage: { url: "/category/image 21.jpg", public_id: "" },
  },
  {
    name: "dessert",
    description: "Sweet indulgences, baked cakes, and festive Indian treats.",
    icon: "🍰",
    categoryImage: { url: "/category/image 22.png", public_id: "" },
  },
  {
    name: "lunch",
    description: "Comforting pasta, rice bowls, and balanced midday meals.",
    icon: "🍛",
    categoryImage: { url: "/category/image 23.jpg", public_id: "" },
  },
  {
    name: "chocolate",
    description: "Rich cocoa creations, lava cakes, brownies, and shakes.",
    icon: "🍫",
    categoryImage: { url: "/category/image 24.jpg", public_id: "" },
  },
];

const demoTags = [
  "indian",
  "quick",
  "healthy",
  "breakfast",
  "protein",
  "comfort-food",
  "spicy",
  "sweet",
  "pasta",
  "burger",
  "dinner",
  "easy",
];

async function upsertUser(data) {
  let user = await User.findOne({ email: data.email });
  if (!user) {
    user = new User(data);
    await user.save(); // triggers bcrypt hash pre-save hook
    console.log(`  + Created user: ${data.role.padEnd(10)} | ${data.email}`);
  } else {
    console.log(`  = Exists user:  ${data.role.padEnd(10)} | ${data.email}`);
  }
  return user;
}

async function seedDemo() {
  console.log("Connecting to MongoDB:", MONGODB_URL.replace(/\/\/[^@]+@/, "//***:***@"));
  await mongoose.connect(MONGODB_URL, { serverSelectionTimeoutMS: 15000 });
  console.log("Connected to MongoDB!\n");

  // 1. Seed Users
  console.log("1) Seeding users for all roles...");
  const usersByEmail = {};
  for (const u of demoUsers) {
    usersByEmail[u.email] = await upsertUser(u);
  }
  const admin = usersByEmail["admin@cookify.demo"];
  const chefRahul = usersByEmail["chef.rahul@cookify.demo"];
  const chefAnjali = usersByEmail["chef.anjali@cookify.demo"];
  const chefPending = usersByEmail["chef.pending@cookify.demo"];
  const demoUser = usersByEmail["user@cookify.demo"];
  const priya = usersByEmail["priya@cookify.demo"];
  const modNeha = usersByEmail["mod@cookify.demo"];

  // 2. Seed Categories
  console.log("\n2) Seeding categories...");
  const catsByName = {};
  for (const c of demoCategories) {
    let cat = await Category.findOne({ name: c.name });
    if (!cat) {
      cat = await Category.create({ ...c, isActive: true, isDeleted: false });
      console.log(`  + Created category: ${c.name}`);
    }
    catsByName[c.name] = cat;
  }

  // 3. Seed Tags
  console.log("\n3) Seeding tags...");
  for (const t of demoTags) {
    await Tag.findOneAndUpdate(
      { name: t },
      { $setOnInsert: { name: t, count: 1 } },
      { upsert: true, new: true }
    );
  }

  // 4. Seed Recipes
  console.log("\n4) Seeding recipes...");
  const recipeSeeds = [
    {
      title: "Big & Juicy Wagyu Beef Cheeseburger",
      slug: "big-juicy-wagyu-beef-cheeseburger",
      description:
        "A restaurant-style double seared cheeseburger layered with melted cheddar, crisp lettuce, caramelized onions, and smoky house sauce inside a toasted brioche bun.",
      author: chefRahul._id,
      categoryId: catsByName["meat"]._id,
      dishImage: { url: "/reciepies/resp1.jpg", public_id: "", resource_type: "image" },
      prepTime: { value: 15, unit: "min" },
      cookTime: { value: 15, unit: "min" },
      servings: 2,
      difficultyLevel: "MEDIUM",
      tags: ["burger", "protein", "comfort-food"],
      isPublished: true,
      ingredients: [
        { name: "Burger patties", quantity: "2", unit: "pcs" },
        { name: "Brioche buns", quantity: "2", unit: "pcs" },
        { name: "Cheddar cheese slices", quantity: "2", unit: "slices" },
        { name: "Caramelized onions", quantity: "1/2", unit: "cup" },
        { name: "Crisp lettuce & tomato", quantity: "4", unit: "slices" },
      ],
      nutrients: [
        { name: "Calories", quantity: "520", unit: "kcal" },
        { name: "Protein", quantity: "28", unit: "g" },
        { name: "Carbohydrates", quantity: "38", unit: "g" },
        { name: "Fat", quantity: "26", unit: "g" },
      ],
      directions: [
        { stepNumber: 1, heading: "Season Patties", description: "Season both sides generously with sea salt and freshly cracked black pepper." },
        { stepNumber: 2, heading: "Sear High Heat", description: "Sear 2–3 minutes per side on a hot cast-iron skillet, topping with cheddar in the final minute." },
        { stepNumber: 3, heading: "Assemble & Serve", description: "Toast buttered brioche buns, spread sauce, layer crisp veggies, hot patty, and caramelized onions." },
      ],
      likes: [demoUser._id, priya._id, chefAnjali._id, admin._id],
      saves: [demoUser._id, priya._id],
      views: [demoUser._id, priya._id, chefAnjali._id, admin._id, modNeha._id],
      shares: [demoUser._id, priya._id],
      ratings: [
        { user: demoUser._id, value: 5 },
        { user: priya._id, value: 5 },
      ],
      avgRating: 5,
      totalRatings: 2,
      createdAt: daysAgo(6),
    },
    {
      title: "Fresh Lime Roasted Salmon with Ginger Sauce",
      slug: "fresh-lime-roasted-salmon-ginger-sauce",
      description:
        "Tender oven-roasted salmon fillets glazed with zesty lime juice, grated ginger, garlic, and light soy — ready in under 30 minutes for a healthy dinner.",
      author: chefAnjali._id,
      categoryId: catsByName["lunch"]._id,
      dishImage: { url: "/reciepies/resp2.jpg", public_id: "", resource_type: "image" },
      prepTime: { value: 10, unit: "min" },
      cookTime: { value: 18, unit: "min" },
      servings: 2,
      difficultyLevel: "EASY",
      tags: ["healthy", "protein", "dinner"],
      isPublished: true,
      ingredients: [
        { name: "Salmon fillets", quantity: "350", unit: "g" },
        { name: "Fresh lime juice", quantity: "2", unit: "tbsp" },
        { name: "Grated ginger", quantity: "1", unit: "tbsp" },
        { name: "Olive oil", quantity: "1", unit: "tbsp" },
        { name: "Garlic cloves (minced)", quantity: "3", unit: "pcs" },
      ],
      nutrients: [
        { name: "Calories", quantity: "340", unit: "kcal" },
        { name: "Protein", quantity: "32", unit: "g" },
        { name: "Carbohydrates", quantity: "6", unit: "g" },
        { name: "Fat", quantity: "20", unit: "g" },
      ],
      directions: [
        { stepNumber: 1, heading: "Preheat Oven", description: "Preheat oven to 200°C and line a baking tray with parchment paper." },
        { stepNumber: 2, heading: "Prepare Glaze", description: "Whisk together lime juice, ginger, garlic, olive oil, and a pinch of salt." },
        { stepNumber: 3, heading: "Roast Salmon", description: "Brush glaze over fillets and roast 15–18 minutes until flaky and lightly golden." },
      ],
      likes: [demoUser._id, chefRahul._id, priya._id],
      saves: [demoUser._id],
      views: [demoUser._id, chefRahul._id, priya._id, admin._id],
      shares: [priya._id],
      ratings: [
        { user: demoUser._id, value: 4 },
        { user: priya._id, value: 5 },
      ],
      avgRating: 4.5,
      totalRatings: 2,
      createdAt: daysAgo(5),
    },
    {
      title: "Strawberry Oatmeal Pancake with Honey Syrup",
      slug: "strawberry-oatmeal-pancake-honey-syrup",
      description:
        "Fluffy whole-grain oat pancakes topped with macerated fresh strawberries, warm raw honey drizzle, and toasted almonds.",
      author: chefAnjali._id,
      categoryId: catsByName["breakfast"]._id,
      dishImage: { url: "/reciepies/resp3.jpg", public_id: "", resource_type: "image" },
      prepTime: { value: 10, unit: "min" },
      cookTime: { value: 15, unit: "min" },
      servings: 3,
      difficultyLevel: "EASY",
      tags: ["breakfast", "healthy", "sweet"],
      isPublished: true,
      ingredients: [
        { name: "Rolled oats (blended)", quantity: "1.5", unit: "cups" },
        { name: "Milk", quantity: "1", unit: "cup" },
        { name: "Fresh strawberries", quantity: "1", unit: "cup" },
        { name: "Raw honey", quantity: "3", unit: "tbsp" },
        { name: "Baking powder", quantity: "1", unit: "tsp" },
      ],
      nutrients: [
        { name: "Calories", quantity: "290", unit: "kcal" },
        { name: "Protein", quantity: "10", unit: "g" },
        { name: "Carbohydrates", quantity: "48", unit: "g" },
        { name: "Fiber", quantity: "6", unit: "g" },
      ],
      directions: [
        { stepNumber: 1, heading: "Blend Batter", description: "Blend oats, milk, baking powder, and a pinch of cinnamon until smooth." },
        { stepNumber: 2, heading: "Cook Pancakes", description: "Pour small ladles onto a lightly greased non-stick pan and flip when bubbles appear." },
        { stepNumber: 3, heading: "Top & Drizzle", description: "Stack warm pancakes, crown with sliced strawberries, and drizzle honey syrup." },
      ],
      likes: [priya._id, demoUser._id, modNeha._id],
      saves: [priya._id, demoUser._id],
      views: [priya._id, demoUser._id, modNeha._id, chefRahul._id],
      shares: [demoUser._id],
      ratings: [{ user: priya._id, value: 5 }],
      avgRating: 5,
      totalRatings: 1,
      createdAt: daysAgo(4),
    },
    {
      title: "Fresh & Healthy Mixed Avocado Salad",
      slug: "fresh-healthy-mixed-avocado-salad",
      description:
        "Crisp garden greens tossed with ripe avocado, cherry tomatoes, cucumber ribbons, roasted chickpeas, and a tangy lemon-herb dressing.",
      author: chefAnjali._id,
      categoryId: catsByName["vegan"]._id,
      dishImage: { url: "/reciepies/resp4.jpg", public_id: "", resource_type: "image" },
      prepTime: { value: 12, unit: "min" },
      cookTime: { value: 5, unit: "min" },
      servings: 2,
      difficultyLevel: "EASY",
      tags: ["healthy", "quick", "easy"],
      isPublished: true,
      ingredients: [
        { name: "Mixed lettuce & spinach", quantity: "3", unit: "cups" },
        { name: "Ripe avocado", quantity: "1", unit: "pc" },
        { name: "Cherry tomatoes", quantity: "1", unit: "cup" },
        { name: "Roasted chickpeas", quantity: "1/2", unit: "cup" },
        { name: "Lemon-herb dressing", quantity: "3", unit: "tbsp" },
      ],
      nutrients: [
        { name: "Calories", quantity: "240", unit: "kcal" },
        { name: "Protein", quantity: "9", unit: "g" },
        { name: "Fiber", quantity: "8", unit: "g" },
        { name: "Fat", quantity: "14", unit: "g" },
      ],
      directions: [
        { stepNumber: 1, heading: "Chop Veggies", description: "Wash and dry salad greens, halve cherry tomatoes, and dice ripe avocado." },
        { stepNumber: 2, heading: "Toss Gently", description: "Combine in a large bowl with crunchy roasted chickpeas and drizzle dressing just before serving." },
      ],
      likes: [demoUser._id, modNeha._id],
      saves: [demoUser._id, modNeha._id],
      views: [demoUser._id, modNeha._id, priya._id],
      shares: [modNeha._id],
      ratings: [{ user: demoUser._id, value: 4 }],
      avgRating: 4,
      totalRatings: 1,
      createdAt: daysAgo(3),
    },
    {
      title: "Chicken Meatballs with Cream Cheese Glaze",
      slug: "chicken-meatballs-cream-cheese-glaze",
      description:
        "Juicy herb-spiced chicken meatballs simmered in a velvety garlic cream cheese skillet sauce — perfect over pasta or warm crusty bread.",
      author: chefRahul._id,
      categoryId: catsByName["meat"]._id,
      dishImage: { url: "/reciepies/resp5.jpg", public_id: "", resource_type: "image" },
      prepTime: { value: 20, unit: "min" },
      cookTime: { value: 20, unit: "min" },
      servings: 4,
      difficultyLevel: "MEDIUM",
      tags: ["protein", "dinner", "comfort-food"],
      isPublished: true,
      ingredients: [
        { name: "Minced chicken", quantity: "500", unit: "g" },
        { name: "Cream cheese", quantity: "100", unit: "g" },
        { name: "Breadcrumbs", quantity: "1/2", unit: "cup" },
        { name: "Garlic & Italian herbs", quantity: "2", unit: "tsp" },
      ],
      nutrients: [
        { name: "Calories", quantity: "410", unit: "kcal" },
        { name: "Protein", quantity: "30", unit: "g" },
        { name: "Fat", quantity: "22", unit: "g" },
      ],
      directions: [
        { stepNumber: 1, heading: "Shape Meatballs", description: "Mix minced chicken, breadcrumbs, herbs, salt, and pepper; roll into even bite-sized balls." },
        { stepNumber: 2, heading: "Brown & Simmer", description: "Pan-sear meatballs until golden, then simmer in whisked garlic cream cheese sauce for 8 minutes." },
      ],
      likes: [demoUser._id, chefAnjali._id, admin._id],
      saves: [admin._id],
      views: [demoUser._id, chefAnjali._id, admin._id, priya._id],
      shares: [admin._id],
      ratings: [{ user: chefAnjali._id, value: 5 }],
      avgRating: 5,
      totalRatings: 1,
      createdAt: daysAgo(2),
    },
    {
      title: "Fruity Pancake with Orange & Blueberry",
      slug: "fruity-pancake-orange-blueberry",
      description:
        "Golden buttermilk pancakes bursting with juicy blueberries and bright citrus orange zest — a weekend brunch favorite.",
      author: chefAnjali._id,
      categoryId: catsByName["dessert"]._id,
      dishImage: { url: "/reciepies/resp6.jpg", public_id: "", resource_type: "image" },
      prepTime: { value: 10, unit: "min" },
      cookTime: { value: 15, unit: "min" },
      servings: 2,
      difficultyLevel: "EASY",
      tags: ["breakfast", "sweet", "easy"],
      isPublished: true,
      ingredients: [
        { name: "All-purpose flour", quantity: "1", unit: "cup" },
        { name: "Fresh blueberries", quantity: "3/4", unit: "cup" },
        { name: "Orange zest", quantity: "1", unit: "tsp" },
        { name: "Maple syrup", quantity: "2", unit: "tbsp" },
      ],
      nutrients: [
        { name: "Calories", quantity: "320", unit: "kcal" },
        { name: "Carbohydrates", quantity: "52", unit: "g" },
        { name: "Protein", quantity: "8", unit: "g" },
      ],
      directions: [
        { stepNumber: 1, heading: "Fold Zest & Berries", description: "Whisk batter until just combined, then gently fold in orange zest and fresh blueberries." },
        { stepNumber: 2, heading: "Griddle & Serve", description: "Cook on medium-low until edges set and golden brown; finish with maple syrup and orange wedges." },
      ],
      likes: [priya._id, demoUser._id],
      saves: [priya._id],
      views: [priya._id, demoUser._id, chefRahul._id],
      shares: [],
      ratings: [{ user: priya._id, value: 4 }],
      avgRating: 4,
      totalRatings: 1,
      createdAt: daysAgo(2),
    },
    {
      title: "One-Pot Spiced Chicken & Basmati Rice",
      slug: "one-pot-spiced-chicken-basmati-rice",
      description:
        "Fragrant long-grain basmati rice cooked together with tender spiced chicken thighs, saffron, caramelized onions, and fresh mint.",
      author: chefRahul._id,
      categoryId: catsByName["lunch"]._id,
      dishImage: { url: "/reciepies/resp7.jpg", public_id: "", resource_type: "image" },
      prepTime: { value: 15, unit: "min" },
      cookTime: { value: 30, unit: "min" },
      servings: 4,
      difficultyLevel: "MEDIUM",
      tags: ["indian", "spicy", "comfort-food"],
      isPublished: true,
      ingredients: [
        { name: "Basmati rice", quantity: "1.5", unit: "cups" },
        { name: "Chicken thighs", quantity: "500", unit: "g" },
        { name: "Biryani masala", quantity: "2", unit: "tbsp" },
        { name: "Fresh mint & coriander", quantity: "1/2", unit: "cup" },
      ],
      nutrients: [
        { name: "Calories", quantity: "460", unit: "kcal" },
        { name: "Protein", quantity: "29", unit: "g" },
        { name: "Carbohydrates", quantity: "55", unit: "g" },
      ],
      directions: [
        { stepNumber: 1, heading: "Sear Chicken", description: "Brown marinated chicken with whole spices and sliced onions in a heavy-bottomed pot." },
        { stepNumber: 2, heading: "Steam Rice", description: "Stir in soaked basmati rice and warm stock, cover tightly, and cook on low heat for 18 minutes." },
        { stepNumber: 3, heading: "Rest & Fluff", description: "Rest covered for 5 minutes, garnish with mint, and fluff gently with a fork." },
      ],
      likes: [demoUser._id, priya._id, chefAnjali._id, modNeha._id, admin._id],
      saves: [demoUser._id, priya._id],
      views: [demoUser._id, priya._id, chefAnjali._id, modNeha._id, admin._id],
      shares: [demoUser._id, chefAnjali._id],
      ratings: [
        { user: demoUser._id, value: 5 },
        { user: priya._id, value: 5 },
        { user: admin._id, value: 4 },
      ],
      avgRating: 4.7,
      totalRatings: 3,
      createdAt: daysAgo(1),
    },
    {
      title: "Creamy Garlic Chicken & Bacon Pasta",
      slug: "creamy-garlic-chicken-bacon-pasta",
      description:
        "Silky fettuccine tossed in roasted garlic parmesan sauce with crispy smoked bacon bits and juicy herb chicken strips.",
      author: chefRahul._id,
      categoryId: catsByName["lunch"]._id,
      dishImage: { url: "/reciepies/resp8.jpg", public_id: "", resource_type: "image" },
      prepTime: { value: 15, unit: "min" },
      cookTime: { value: 20, unit: "min" },
      servings: 3,
      difficultyLevel: "MEDIUM",
      tags: ["pasta", "comfort-food", "dinner"],
      isPublished: true,
      ingredients: [
        { name: "Fettuccine pasta", quantity: "300", unit: "g" },
        { name: "Chicken breast", quantity: "250", unit: "g" },
        { name: "Heavy cream", quantity: "1", unit: "cup" },
        { name: "Parmesan cheese", quantity: "1/2", unit: "cup" },
      ],
      nutrients: [
        { name: "Calories", quantity: "580", unit: "kcal" },
        { name: "Protein", quantity: "31", unit: "g" },
        { name: "Carbohydrates", quantity: "54", unit: "g" },
      ],
      directions: [
        { stepNumber: 1, heading: "Boil Pasta", description: "Cook fettuccine al dente in salted boiling water; reserve 1/2 cup pasta water." },
        { stepNumber: 2, heading: "Build Sauce", description: "Sauté chicken and garlic, pour in cream and parmesan, and toss pasta until glossy." },
      ],
      likes: [demoUser._id, priya._id],
      saves: [demoUser._id],
      views: [demoUser._id, priya._id, chefAnjali._id],
      shares: [priya._id],
      ratings: [{ user: demoUser._id, value: 4 }],
      avgRating: 4,
      totalRatings: 1,
      createdAt: daysAgo(1),
    },
    {
      title: "Molten Dark Chocolate Lava Cake",
      slug: "molten-dark-chocolate-lava-cake",
      description:
        "Decadent bakery-style chocolate cakes with tender baked edges and an irresistibly gooey dark chocolate ganache center.",
      author: chefAnjali._id,
      categoryId: catsByName["chocolate"]._id,
      dishImage: { url: "/reciepies/image 26.jpg", public_id: "", resource_type: "image" },
      prepTime: { value: 15, unit: "min" },
      cookTime: { value: 12, unit: "min" },
      servings: 2,
      difficultyLevel: "HARD",
      tags: ["sweet", "comfort-food", "dinner"],
      isPublished: true,
      ingredients: [
        { name: "70% Dark chocolate", quantity: "120", unit: "g" },
        { name: "Unsalted butter", quantity: "100", unit: "g" },
        { name: "Powdered sugar", quantity: "1/2", unit: "cup" },
        { name: "Flour", quantity: "1/4", unit: "cup" },
      ],
      nutrients: [
        { name: "Calories", quantity: "440", unit: "kcal" },
        { name: "Sugar", quantity: "26", unit: "g" },
        { name: "Fat", quantity: "28", unit: "g" },
      ],
      directions: [
        { stepNumber: 1, heading: "Melt Chocolate", description: "Gently melt dark chocolate and butter over a double boiler until velvety smooth." },
        { stepNumber: 2, heading: "Fold & Bake", description: "Whisk in sugar and flour, divide into buttered ramekins, and bake at 220°C for exactly 11 minutes." },
      ],
      likes: [demoUser._id, priya._id, chefRahul._id, modNeha._id],
      saves: [demoUser._id, priya._id],
      views: [demoUser._id, priya._id, chefRahul._id, modNeha._id],
      shares: [priya._id],
      ratings: [
        { user: demoUser._id, value: 5 },
        { user: chefRahul._id, value: 5 },
      ],
      avgRating: 5,
      totalRatings: 2,
      createdAt: daysAgo(0),
    },
    {
      title: "Authentic Paneer Butter Masala",
      slug: "authentic-paneer-butter-masala",
      description:
        "Soft cottage cheese cubes simmered in a rich, silky cashew-tomato gravy scented with butter, kasuri methi, and warm garam masala.",
      author: chefRahul._id,
      categoryId: catsByName["vegan"]._id,
      dishImage: { url: "/reciepies/image 26 (1).jpg", public_id: "", resource_type: "image" },
      prepTime: { value: 15, unit: "min" },
      cookTime: { value: 25, unit: "min" },
      servings: 4,
      difficultyLevel: "MEDIUM",
      tags: ["indian", "spicy", "comfort-food"],
      isPublished: true,
      ingredients: [
        { name: "Fresh paneer cubes", quantity: "250", unit: "g" },
        { name: "Ripe tomatoes", quantity: "4", unit: "pcs" },
        { name: "Soaked cashews", quantity: "12", unit: "pcs" },
        { name: "Butter & fresh cream", quantity: "3", unit: "tbsp" },
      ],
      nutrients: [
        { name: "Calories", quantity: "360", unit: "kcal" },
        { name: "Protein", quantity: "16", unit: "g" },
        { name: "Fat", quantity: "24", unit: "g" },
      ],
      directions: [
        { stepNumber: 1, heading: "Blend Makhani Base", description: "Simmer tomatoes, cashews, garlic, and spices until soft, then blend smoothly and strain." },
        { stepNumber: 2, heading: "Simmer Paneer", description: "Cook puree in butter, add golden paneer cubes, finish with cream and crushed kasuri methi." },
      ],
      likes: [demoUser._id, priya._id, admin._id],
      saves: [demoUser._id, admin._id],
      views: [demoUser._id, priya._id, admin._id, chefAnjali._id],
      shares: [demoUser._id],
      ratings: [{ user: admin._id, value: 5 }],
      avgRating: 5,
      totalRatings: 1,
      createdAt: daysAgo(0),
    },
    {
      title: "Crispy Masala Dosa (Draft Preview)",
      slug: "crispy-masala-dosa-draft",
      description:
        "Work-in-progress South Indian fermented rice crepe stuffed with spiced turmeric potato masala — saved as a draft inside Chef Studio.",
      author: chefRahul._id,
      categoryId: catsByName["breakfast"]._id,
      dishImage: { url: "/reciepies/image 26 (2).jpg", public_id: "", resource_type: "image" },
      prepTime: { value: 20, unit: "min" },
      cookTime: { value: 15, unit: "min" },
      servings: 4,
      difficultyLevel: "MEDIUM",
      tags: ["indian", "breakfast", "easy"],
      isPublished: false, // Draft for Chef/Admin filtering demo
      ingredients: [
        { name: "Dosa batter", quantity: "3", unit: "cups" },
        { name: "Boiled potatoes", quantity: "4", unit: "pcs" },
      ],
      nutrients: [{ name: "Calories", quantity: "260", unit: "kcal" }],
      directions: [
        { stepNumber: 1, heading: "Spread Batter", description: "Spread a thin swirl of batter on a hot tawa until crisp and golden." },
      ],
      likes: [],
      saves: [],
      views: [chefRahul._id],
      shares: [],
      ratings: [],
      avgRating: 0,
      totalRatings: 0,
      createdAt: daysAgo(3),
    },
  ];

  const createdRecipes = [];
  for (const rs of recipeSeeds) {
    let rec = await Recipe.findOne({ slug: rs.slug });
    if (!rec) {
      rec = await Recipe.create(rs);
      console.log(`  + Created recipe: ${rs.title}`);
    } else {
      console.log(`  = Exists recipe:  ${rs.title}`);
    }
    createdRecipes.push(rec);
  }

  // Sync category counts accurately
  for (const [name, cat] of Object.entries(catsByName)) {
    const count = await Recipe.countDocuments({
      categoryId: cat._id,
      isDeleted: false,
      isPublished: true,
    });
    await Category.findByIdAndUpdate(cat._id, { count });
  }

  // 5. Seed Comments & Nested Replies
  console.log("\n5) Seeding comments & nested replies...");
  const burger = createdRecipes[0];
  const existingComment = await RecipeComment.findOne({ recipeId: burger._id });
  if (!existingComment) {
    const c1 = await RecipeComment.create({
      recipeId: burger._id,
      user: demoUser._id,
      text: "Tried this for dinner last night — the caramelized onions took it to the next level!",
      likes: [chefRahul._id, priya._id],
    });
    await RecipeComment.create({
      recipeId: burger._id,
      user: chefRahul._id,
      parentId: c1._id,
      text: "So glad you loved it! Try adding a tiny pinch of brown sugar to the onions next time.",
      likes: [demoUser._id],
    });
    await RecipeComment.create({
      recipeId: burger._id,
      user: priya._id,
      text: "Super easy to follow with the interactive ingredient checklist!",
      likes: [demoUser._id],
    });
    await Recipe.findByIdAndUpdate(burger._id, { commentsCount: 2 });
    console.log("  + Seeded comments & reply on burger recipe");
  }

  // 6. Seed Moderation Requests (for Admin Dashboard PieChart & Queue)
  console.log("\n6) Seeding moderation requests...");
  const existingChefReq = await DeleteRequest.findOne({
    itemId: chefPending._id,
    itemType: "CHEF",
  });
  if (!existingChefReq) {
    await DeleteRequest.create({
      itemId: chefPending._id,
      itemType: "CHEF",
      requestedBy: chefPending._id,
      reason: "Applied for Chef Creator account — 4 yrs Chinese & Fusion experience.",
      status: "PENDING",
    });
  }

  const draftRecipe = createdRecipes[createdRecipes.length - 1];
  const existingRecipeReq = await DeleteRequest.findOne({
    itemId: draftRecipe._id,
    itemType: "RECIPE",
  });
  if (!existingRecipeReq) {
    await DeleteRequest.create({
      itemId: draftRecipe._id,
      itemType: "RECIPE",
      requestedBy: chefRahul._id,
      reason: "Replacing this draft with a full step-by-step video recipe.",
      status: "PENDING",
    });
  }

  const existingHist1 = await DeleteRequest.findOne({
    itemId: chefAnjali._id,
    itemType: "CHEF",
    status: "APPROVED",
  });
  if (!existingHist1) {
    await DeleteRequest.create({
      itemId: chefAnjali._id,
      itemType: "CHEF",
      requestedBy: chefAnjali._id,
      reason: "Verified pastry chef credentials.",
      status: "APPROVED",
      reviewedBy: admin._id,
      reviewedAt: daysAgo(10),
    });
  }

  const existingHist2 = await DeleteRequest.findOne({
    itemId: createdRecipes[2]._id,
    itemType: "RECIPE",
    status: "REJECTED",
  });
  if (!existingHist2) {
    await DeleteRequest.create({
      itemId: createdRecipes[2]._id,
      itemType: "RECIPE",
      requestedBy: chefAnjali._id,
      reason: "Duplicate check — kept published version as it has high ratings.",
      status: "REJECTED",
      reviewedBy: admin._id,
      reviewedAt: daysAgo(2),
    });
  }

  // 7. Seed Audit Logs
  console.log("\n7) Seeding audit logs...");
  const logCount = await AuditLog.countDocuments();
  if (logCount < 5) {
    await AuditLog.insertMany([
      { action: "USER_REGISTERED", performedBy: demoUser._id, targetId: demoUser._id, targetType: "USER", createdAt: daysAgo(6) },
      { action: "CHEF_APPROVED", performedBy: admin._id, targetId: chefRahul._id, targetType: "CHEF", createdAt: daysAgo(5) },
      { action: "RECIPE_CREATED", performedBy: chefRahul._id, targetId: burger._id, targetType: "RECIPE", createdAt: daysAgo(4) },
      { action: "RECIPE_CREATED", performedBy: chefAnjali._id, targetId: createdRecipes[1]._id, targetType: "RECIPE", createdAt: daysAgo(3) },
      { action: "DELETE_REQUESTED", performedBy: chefRahul._id, targetId: draftRecipe._id, targetType: "RECIPE", createdAt: daysAgo(1) },
      { action: "CHEF_REGISTERED_PENDING_APPROVAL", performedBy: chefPending._id, targetId: chefPending._id, targetType: "CHEF", createdAt: daysAgo(1) },
    ]);
    console.log("  + Seeded 6 sample audit log entries");
  }

  console.log("\n========================================================");
  console.log("DEMO SEED COMPLETED SUCCESSFULLY!");
  console.log("========================================================");
  console.log("ROLE        | USERNAME       | EMAIL                      | PASSWORD");
  console.log("------------+----------------+----------------------------+-----------");
  for (const u of demoUsers) {
    console.log(
      `${u.role.padEnd(11)} | ${u.username.padEnd(14)} | ${u.email.padEnd(26)} | ${u.password}`
    );
  }
  console.log("========================================================\n");

  await mongoose.disconnect();
}

seedDemo().catch((err) => {
  console.error("Demo seeding failed:", err.message);
  process.exit(1);
});
