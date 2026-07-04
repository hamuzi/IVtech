const jwt = require("jsonwebtoken");

const { hashPassword } = require("../db/seedUsers");
const User = require("../models/User");

/* Remove internal fields before returning user data to the client. */
function sanitizeUser(user) {
  return {
    id: user._id,
    nickname: user.nickname,
    fullName: user.fullName,
    email: user.email,
  };
}

/* Authenticate a user and return a one-hour JWT session. */
function loginUser(credentials) {
  const email = (credentials.email || "").trim().toLowerCase();
  const password = credentials.password || "";

  if (!email || !password) {
    const error = new Error("Email and password are required.");
    error.status = 400;
    error.data = {
      email: Boolean(email),
      password: Boolean(password),
    };
    return Promise.reject(error);
  }

  return User.findOne({
    email,
    password: hashPassword(password),
  })
    .then((user) => {
      if (!user) {
        const error = new Error("Invalid email or password.");
        error.status = 401;
        error.data = null;
        throw error;
      }

      const token = jwt.sign(
        { userId: user._id.toString() },
        process.env.JWT_SECRET || "ivoverflow-secret",
        { expiresIn: "1h" }
      );

      return {
        token,
        expiresIn: 3600,
        user: sanitizeUser(user),
      };
    })
    .catch((error) => {
      if (error.status) {
        throw error;
      }

      error.status = 500;
      error.message = "Failed to login user.";
      error.data = null;
      throw error;
    });
}

/* Fetch the public profile of the authenticated user. */
function getUserInfo(userId) {
  return User.findById(userId)
    .then((user) => {
      if (!user) {
        const error = new Error("User not found.");
        error.status = 404;
        error.data = {
          userId,
        };
        throw error;
      }

      return sanitizeUser(user);
    })
    .catch((error) => {
      if (error.status) {
        throw error;
      }

      error.status = 500;
      error.message = "Failed to fetch user information.";
      error.data = null;
      throw error;
    });
}

module.exports = {
  getUserInfo,
  loginUser,
  sanitizeUser,
};
