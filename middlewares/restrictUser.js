const jwt = require("jsonwebtoken");
const secrateKey = process.env.SECRET_KEY;

function restrictAccess(req, res, next) {
  const token = req?.cookies?.id;
  if (!token) {
    return res.json({ message: "you are not authorized" });
  }
  try {
    const decoded = jwt.verify(token, secrateKey);
    if (!req?.user) {
      req.user = decoded;
    }

    next();
  } catch (err) {
    console.log(err.message);
  }
}

function isLoggedIn(req, res, next) {
  const token = req?.cookies.id;
  if (token) {
    return res.render("profilePage");
    next();
  }
  next();
}

module.exports = { restrictAccess, isLoggedIn };
