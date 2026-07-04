const crypto = require("crypto");

const User = require("../models/User");

const DEFAULT_USERS = [
  {
    nickname: "debugDina",
    fullName: "Dina Cohen",
    email: "dina@ivoverflow.dev",
    password: "Dina123!",
  },
  {
    nickname: "stackSam",
    fullName: "Sam Levi",
    email: "sam@ivoverflow.dev",
    password: "Sam123!",
  },
  {
    nickname: "nodeNoa",
    fullName: "Noa Israeli",
    email: "noa@ivoverflow.dev",
    password: "Noa123!",
  },
];

/* creates a SHA-512 hash of the given password. */
function hashPassword(password) {
  return crypto.createHash("sha512").update(password).digest("hex");
}

/* builds an array of user objects with hashed passwords from the default users. */
function buildDefaultUsers() {
  return DEFAULT_USERS.map((user) => ({
    nickname: user.nickname,
    fullName: user.fullName,
    email: user.email.toLowerCase(),
    password: hashPassword(user.password),
  }));
}

/* seeds the default users into the database, updating existing users or creating new ones. */
function seedDefaultUsers() {
  const users = buildDefaultUsers();

  return Promise.all(
    users.map((user) =>
      User.findOneAndUpdate({ email: user.email }, user, {
        new: true,
        upsert: true,
        setDefaultsOnInsert: true,
      })
    )
  ).then(() => undefined);
}

module.exports = {
  buildDefaultUsers,
  hashPassword,
  seedDefaultUsers,
};
