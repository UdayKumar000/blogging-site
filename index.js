const express = require("express");
const app = express();
const path = require("path");
const staticRouter = require("./routes/staticRouter");
const userRouter = require("./routes/userRouter");
const port = process.env.PORT || 3000;
const multer = require("multer");
const upload = multer();
const connection = require("./dbConnect/connection");
const cookieParser = require("cookie-parser");

app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "views"));

app.use(cookieParser());
app.use(express.json());
app.use(express.urlencoded({ extended: false }));

app.use("/", staticRouter);
app.use("/author", userRouter);

app.listen(port, (err) => {
  if (err) console.log("Error");
  console.log(`server started at ${port}`);
});
