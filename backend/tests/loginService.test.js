const test = require("node:test");
const assert = require("node:assert/strict");

process.env.JWT_SECRET = "test-secret";

const User = require("../models/User");
const loginService = require("../services/loginService");

test("loginUser returns token and sanitized user for valid credentials", async () => {
  const originalFindOne = User.findOne;

  User.findOne = () =>
    Promise.resolve({
      _id: "507f191e810c19729de860ea",
      nickname: "debugDina",
      fullName: "Dina Cohen",
      email: "dina@ivoverflow.dev",
    });

  const result = await loginService.loginUser({
    email: "dina@ivoverflow.dev",
    password: "Dina123!",
  });

  assert.equal(typeof result.token, "string");
  assert.equal(result.expiresIn, 3600);
  assert.deepEqual(result.user, {
    id: "507f191e810c19729de860ea",
    nickname: "debugDina",
    fullName: "Dina Cohen",
    email: "dina@ivoverflow.dev",
  });

  User.findOne = originalFindOne;
});

test("loginUser rejects invalid credentials", async () => {
  const originalFindOne = User.findOne;

  User.findOne = () => Promise.resolve(null);

  await assert.rejects(
    loginService.loginUser({
      email: "missing@ivoverflow.dev",
      password: "wrong",
    }),
    {
      message: "Invalid email or password.",
      status: 401,
    }
  );

  User.findOne = originalFindOne;
});

test("getUserInfo returns the sanitized user profile", async () => {
  const originalFindById = User.findById;

  User.findById = () =>
    Promise.resolve({
      _id: "507f191e810c19729de860eb",
      nickname: "stackSam",
      fullName: "Sam Levi",
      email: "sam@ivoverflow.dev",
      password: "hidden",
    });

  const result = await loginService.getUserInfo("507f191e810c19729de860eb");

  assert.deepEqual(result, {
    id: "507f191e810c19729de860eb",
    nickname: "stackSam",
    fullName: "Sam Levi",
    email: "sam@ivoverflow.dev",
  });

  User.findById = originalFindById;
});
