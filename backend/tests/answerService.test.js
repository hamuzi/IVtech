const test = require("node:test");
const assert = require("node:assert/strict");

const Answer = require("../models/Answer");
const Question = require("../models/Question");
const Vote = require("../models/Vote");
const answerService = require("../services/answerService");

test("createAnswer stores a new answer when the question exists", async () => {
  const originalQuestionFindById = Question.findById;
  const originalAnswerCreate = Answer.create;
  const originalAnswerFindById = Answer.findById;

  Question.findById = () => Promise.resolve({ _id: "507f191e810c19729de860ec" });
  Answer.create = () => Promise.resolve({ _id: "507f191e810c19729de860ed" });
  Answer.findById = () => ({
    populate: () =>
      Promise.resolve({
        _id: "507f191e810c19729de860ed",
        body: "Try checking the middleware order.",
      }),
  });

  const result = await answerService.createAnswer({
    questionId: "507f191e810c19729de860ec",
    body: "Try checking the middleware order.",
    userId: "507f191e810c19729de860ea",
  });

  assert.equal(result.body, "Try checking the middleware order.");

  Question.findById = originalQuestionFindById;
  Answer.create = originalAnswerCreate;
  Answer.findById = originalAnswerFindById;
});

test("voteOnTarget upserts a vote for an existing question", async () => {
  const originalFindById = Question.findById;
  const originalFindOneAndUpdate = Vote.findOneAndUpdate;

  Question.findById = () => Promise.resolve({ _id: "507f191e810c19729de860ec" });
  Vote.findOneAndUpdate = () =>
    Promise.resolve({
      targetType: "question",
      value: 1,
    });

  const result = await answerService.voteOnTarget({
    targetType: "question",
    targetId: "507f191e810c19729de860ec",
    value: 1,
    userId: "507f191e810c19729de860ea",
  });

  assert.equal(result.value, 1);

  Question.findById = originalFindById;
  Vote.findOneAndUpdate = originalFindOneAndUpdate;
});

test("getVotes returns aggregated score details", async () => {
  const originalFind = Vote.find;

  Vote.find = () =>
    Promise.resolve([{ value: 1 }, { value: 1 }, { value: -1 }]);

  const result = await answerService.getVotes({
    targetType: "question",
    targetId: "507f191e810c19729de860ec",
  });

  assert.deepEqual(result, {
    targetType: "question",
    targetId: "507f191e810c19729de860ec",
    upVotes: 2,
    downVotes: 1,
    score: 1,
  });

  Vote.find = originalFind;
});
