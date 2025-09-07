const express = require("express");
const staticRouter = express.Router();
const multer = require("multer");
const path = require("path");
const uploadPath = path.join(__dirname, "../my-uploads");
let fileName = "";
const storage = multer.diskStorage({
  destination: function (req, file, cb) {
    cb(null, uploadPath);
  },
  filename: function (req, file, cb) {
    const uniqueSuffix = Date.now() + "-" + Math.round(Math.random() * 1e9);
    fileName = file.fieldname + "-" + uniqueSuffix;
    cb(null, fileName);
  },
});

const upload = multer({ storage: storage });

const {
  addPost,
  getAllPosts,
  getPostById,
} = require("../controllers/postControllers");
const { signUp, login, logOut } = require("../controllers/userControlers");
const { restrictAccess, isLoggedIn } = require("../middlewares/restrictUser");
const {
  renderSignUp,
  renderLogin,
  renderHome,
  renderProfile,
  renderAddPost,
} = require("../controllers/renderControllers");
staticRouter.get("/", isLoggedIn, renderHome);
staticRouter.get("/login", renderLogin);
staticRouter.get("/signin", renderSignUp);
// staticRouter.get("/profile", profilePage);
// staticRouter.get("/blogs", showAllBlogs);
// staticRouter.get("blogs/:id", showOneBlog);
staticRouter.post("/signup", signUp);
staticRouter.post("/login", login);
staticRouter.get("/profile", restrictAccess, renderProfile);
staticRouter.get("/logout", logOut);
staticRouter.get("/addpost", restrictAccess, renderAddPost);
staticRouter.post("/addpost", restrictAccess, upload.single("file"), addPost);
staticRouter.get("/posts", getAllPosts);
staticRouter.get("/posts/:id", getPostById);

module.exports = staticRouter;
