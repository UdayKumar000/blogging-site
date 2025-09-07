const { v4: uuidv4 } = require("uuid");

const Blog = require("../model/blogSchema");
const User = require("../model/userModel");

async function addPost(req, res) {
  try {
    const blogId = uuidv4();
    const fileName = req?.file?.filename || null;
    console.log(req.body);

    const foundUser = await User.findOne({ email: req.user.email });
    if (!foundUser) {
      return res.json({ Error: "Error Occured" });
    }
    const reqBody = req?.body;
    if (!reqBody) {
      return res.json({ message: "Fill all Fields" });
    }

    if (!reqBody?.title || !reqBody?.content) {
      return res.json({ message: "Fill all Fields" });
    }

    await Blog.create({
      blogId,
      title: reqBody.title,
      author: foundUser.email,
      content: reqBody.content,
      media: fileName,
    });

    return res.json({
      Success: "Blog Created Successfully",
      Title: reqBody.title,
    });
  } catch (err) {
    return res.json({ Error: err.message });
  }
}

async function getAllPosts(req, res) {
  try {
    const allPosts = await Blog.find({});
    return res.json({ Posts: allPosts });
  } catch (err) {
    return res.json({ Error: err.message });
  }
}

async function getPostById(req, res) {
  try {
    const blogId = req?.params?.id;
    const foundBlog = await Blog.findOne({ blogId });
    if (!foundBlog) {
      return res.send("Blog Not Found");
    }
    return res.send(foundBlog);
  } catch (err) {
    return res.json({ Error: err.message });
  }
}

module.exports = { addPost, getAllPosts, getPostById };
