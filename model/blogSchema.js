const db = require("mongoose");

const blogSchema = db.Schema({
  blogId: {
    type: String,
    required: true,
    unique: true,
  },
  title: {
    type: String,
    required: true,
  },
  author: {
    type: String,
    required: true,
  },
  content: {
    type: String,
    required: true,
  },
  media: {
    type: String,
  },
  visitedBy: {
    type: String,
  },
});
const Blog = db.model("Blog", blogSchema);
module.exports = Blog;
