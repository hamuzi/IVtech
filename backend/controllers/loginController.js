const loginService = require("../services/loginService");

/* Handle the login endpoint and return a JWT for valid credentials. */
async function login(req, res, next) {
  try {
    const result = await loginService.loginUser(req.body);
    res.status(200).json(result);
  } catch (error) {
    next(error);
  }
}

/* Handle the endpoint that returns the authenticated user profile. */
async function getUserInfo(req, res, next) {
  try {
    const user = await loginService.getUserInfo(req.user.userId);
    res.status(200).json(user);
  } catch (error) {
    next(error);
  }
}

module.exports = {
  getUserInfo,
  login,
};
