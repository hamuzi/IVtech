const test = require("node:test");
const assert = require("node:assert/strict");

const Answer = require("../models/Answer");
const Question = require("../models/Question");
const Vote = require("../models/Vote");
const questionsService = require("../services/questionsService");

test("normalizeTags trims empty values and lowercases valid tags", () => {
  const tags = questionsService.normalizeTags([" Node ", "", "Express", null]);

  assert.deepEqual(tags, ["node", "express"]);
});

test("parseTagFilters supports comma separated tag queries", () => {
  const tags = questionsService.parseTagFilters(" Node, Express ,, JWT ");

  assert.deepEqual(tags, ["node", "express", "jwt"]);
});

test("createQuestion stores a question and returns the populated result", async () => {
  const originalCreate = Question.create;
  const originalFindById = Question.findById;

  Question.create = () => Promise.resolve({ _id: "507f191e810c19729de860ec" });
  Question.findById = () => ({
    populate: () =>
      Promise.resolve({
        _id: "507f191e810c19729de860ec",
        title: "Why is my API failing?",
        body: "I get a 500 response.",
        tags: ["node", "express"],
      }),
  });

  const result = await questionsService.createQuestion({
    title: "Why is my API failing?",
    body: "I get a 500 response.",
    tags: ["Node", "Express"],
    userId: "507f191e810c19729de860ea",
  });

  assert.equal(result.title, "Why is my API failing?");
  assert.deepEqual(result.tags, ["node", "express"]);

  Question.create = originalCreate;
  Question.findById = originalFindById;
});

test("getQuestions returns all questions", async () => {
  const originalFind = Question.find;
  let receivedQuery = null;

  Question.find = (query) => {
    receivedQuery = query;

    return {
    sort: () => ({
      populate: () =>
        Promise.resolve([
          { title: "Question 1" },
          { title: "Question 2" },
        ]),
    }),
    };
  };

  const result = await questionsService.getQuestions();

  assert.equal(result.length, 2);
  assert.deepEqual(receivedQuery, {});

  Question.find = originalFind;
});

test("getQuestions filters questions by normalized tags", async () => {
  const originalFind = Question.find;
  let receivedQuery = null;

  Question.find = (query) => {
    receivedQuery = query;

    return {
      sort: () => ({
        populate: () =>
          Promise.resolve([
            { title: "Question with express" },
          ]),
      }),
    };
  };

  const result = await questionsService.getQuestions({
    tags: " Express,JWT ",
  });

  assert.equal(result.length, 1);
  assert.deepEqual(receivedQuery, {
    tags: {
      $all: ["express", "jwt"],
    },
  });

  Question.find = originalFind;
});

test("getQuestionWithAnswers returns ranked answers with vote totals", async () => {
  const originalFindById = Question.findById;
  const originalAnswerFind = Answer.find;
  const originalVoteFind = Vote.find;

  Question.findById = () => ({
    populate: () =>
      Promise.resolve({
        _id: "507f191e810c19729de860ec",
        title: "Question 1",
      }),
  });

  Answer.find = () => ({
    sort: () => ({
      populate: () =>
        Promise.resolve([
          {
            _id: "507f191e810c19729de860ed",
            body: "Answer 1",
            createdAt: "2024-01-01T00:00:00.000Z",
          },
          {
            _id: "507f191e810c19729de860ee",
            body: "Answer 2",
            createdAt: "2024-01-02T00:00:00.000Z",
          },
        ]),
    }),
  });

  Vote.find = () =>
    Promise.resolve([
      { targetId: "507f191e810c19729de860ed", value: 1 },
      { targetId: "507f191e810c19729de860ed", value: 1 },
      { targetId: "507f191e810c19729de860ee", value: -1 },
    ]);

  const result = await questionsService.getQuestionWithAnswers(
    "507f191e810c19729de860ec"
  );

  assert.equal(result.question.title, "Question 1");
  assert.equal(result.answers.length, 2);
  assert.equal(result.answers[0].body, "Answer 1");
  assert.equal(result.answers[0].score, 2);
  assert.equal(result.answers[0].upVotes, 2);
  assert.equal(result.answers[0].downVotes, 0);
  assert.equal(result.answers[1].body, "Answer 2");
  assert.equal(result.answers[1].score, -1);

  Question.findById = originalFindById;
  Answer.find = originalAnswerFind;
  Vote.find = originalVoteFind;
});
