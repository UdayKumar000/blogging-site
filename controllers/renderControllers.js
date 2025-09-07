function renderSignUp(req, res) {
  return res.render("signinPage");
}
function renderLogin(req, res) {
  return res.render("loginPage");
}
function renderHome(req, res) {
  return res.render("homePage");
}
function renderProfile(req, res) {
  const user = req?.user;
  return res.json(user.name);
  // return res.render("profilePage");
}

function renderAddPost(req, res) {
  return res.render("addPostPage");
}

module.exports = {
  renderHome,
  renderLogin,
  renderSignUp,
  renderProfile,
  renderAddPost,
};
