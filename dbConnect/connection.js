const db = require("mongoose");

const connection = db.connect("mongodb://127.0.0.1:27017/blogposts");

module.exports = connection;
