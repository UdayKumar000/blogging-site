const db = require("mongoose");
const User = require("../model/userModel");
const { checkPassword } = require("./checkPassword");
require("dotenv").config();
const jwt = require("jsonwebtoken");

async function signUp(req, res) {
  try {
    //   return res.json({ message: req.header });
    console.log(req.body);

    if (!req.body) {
      return res.json({ message: "All Fields Are Required" });
    }

    const reqBody = req.body;

    if (
      !reqBody?.location ||
      !reqBody?.dob ||
      !reqBody?.password ||
      !reqBody?.email ||
      !reqBody?.lastName ||
      !reqBody?.firstName
    ) {
      return res.json({ message: "All Fields Are Required" });
    }
    if (reqBody?.email) {
      const userFound = await User.findOne({ email: reqBody.email });
      if (userFound) {
        return res.json({
          message: "Email Already exists",
          email: reqBody.email,
        });
      }
    }

    if (reqBody?.password) {
      if (!checkPassword(reqBody.password)) {
        console.log("weak pass");
        return res.redirect("/signin");
      }
    }
    const { conformPassword, ...insertData } = reqBody;
    const newUser = await User.create({ ...insertData });
    return res.json({ message: "Registered Successfully" });
  } catch (err) {
    console.log("Error", err.message);
    res.send(err.message);
  }
}

async function login(req, res) {
  try {
    console.log(req.body);

    if (!req.body) {
      return res.redirect("/login");
    }
    const reqBody = req.body;
    if (!reqBody?.email || !reqBody?.password) {
      return res.json({ message: "Please Enter Email and Password" });
    }

    const foundUser = await User.findOne({ email: reqBody.email });
    if (!foundUser) {
      return res.json({ message: "Invalid Credintial" });
    }
    console.log(foundUser);
    const isMatch = await foundUser.comparePassword(reqBody.password);
    if (!isMatch) {
      return res.json({ message: "Invalid Credintials" });
    }

    const token = jwt.sign(
      { name: foundUser.firstName, email: foundUser.email },
      process.env.SECRET_KEY,
      { expiresIn: "1h" }
    );
    res.cookie("id", token, {
      httpOnly: true,
      secure: false,
      maxAge: 3600000,
    });
    return res.redirect("/");
  } catch (err) {
    console.log(err.message);
    return res.json({ Error: err.message });
  }
}
function logOut(req, res) {
  req.user = null;
  res.clearCookie("id");
  return res.redirect("/");
}
module.exports = { signUp, login, logOut };
