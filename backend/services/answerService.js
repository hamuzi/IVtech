const mongoose = require("mongoose");

const Answer = require("../models/Answer");
const Question = require("../models/Question");
const Vote = require("../models/Vote");

/* Create a new answer for an existing question. */
function createAnswer(payload) {
  const questionId = payload.questionId || "";
  const body = (payload.body || "").trim();

  if (!mongoose.Types.ObjectId.isValid(questionId)) {
    const error = new Error("A valid questionId is required.");
    error.status = 400;
    error.data = {
      questionId,
    };
    return Promise.reject(error);
  }

  if (!body) {
    const error = new Error("Answer body is required.");
    error.status = 400;
    error.data = null;
    return Promise.reject(error);
  }

  return Question.findById(questionId)
    .then((question) => {
      if (!question) {
        const error = new Error("Question not found.");
        error.status = 404;
        error.data = {
          questionId,
        };
        throw error;
      }

      return Answer.create({
        questionId,
        body,
        createdBy: payload.userId,
      });
    })
    .then((answer) =>
      Answer.findById(answer._id).populate("createdBy", "nickname fullName email")
    )
    .then((answer) => answer)
    .catch((error) => {
      if (error.status) {
        throw error;
      }

      error.status = 500;
      error.message = "Failed to create answer.";
      error.data = null;
      throw error;
    });
}

/* Create or update a vote for a question or answer. */
function voteOnTarget(payload) {
  const targetType = payload.targetType;
  const targetId = payload.targetId || "";
  const value = Number(payload.value);
  const Model = targetType === "question" ? Question : targetType === "answer" ? Answer : null;

  if (!Model) {
    const error = new Error("targetType must be either question or answer.");
    error.status = 400;
    error.data = {
      targetType,
    };
    return Promise.reject(error);
  }

  if (!mongoose.Types.ObjectId.isValid(targetId)) {
    const error = new Error("A valid targetId is required.");
    error.status = 400;
    error.data = {
      targetId,
    };
    return Promise.reject(error);
  }

  if (![1, -1].includes(value)) {
    const error = new Error("Vote value must be 1 or -1.");
    error.status = 400;
    error.data = {
      value,
    };
    return Promise.reject(error);
  }

  return Model.findById(targetId)
    .then((target) => {
      if (!target) {
        const error = new Error(`${targetType} not found.`);
        error.status = 404;
        error.data = {
          targetId,
          targetType,
        };
        throw error;
      }

      return Vote.findOneAndUpdate(
        {
          targetType,
          targetId,
          userId: payload.userId,
        },
        {
          targetType,
          targetId,
          userId: payload.userId,
          value,
        },
        {
          new: true,
          upsert: true,
          setDefaultsOnInsert: true,
        }
      );
    })
    .then((vote) => vote)
    .catch((error) => {
      if (error.status) {
        throw error;
      }

      error.status = 500;
      error.message = "Failed to save vote.";
      error.data = null;
      throw error;
    });
}

/* Return the aggregated vote totals for a question or answer. */
function getVotes(payload) {
  const targetType = payload.targetType;
  const targetId = payload.targetId || "";

  if (!["question", "answer"].includes(targetType)) {
    const error = new Error("targetType must be either question or answer.");
    error.status = 400;
    error.data = {
      targetType,
    };
    return Promise.reject(error);
  }

  if (!mongoose.Types.ObjectId.isValid(targetId)) {
    const error = new Error("A valid targetId is required.");
    error.status = 400;
    error.data = {
      targetId,
    };
    return Promise.reject(error);
  }

  return Vote.find({ targetType, targetId })
    .then((votes) => {
      const upVotes = votes.filter((vote) => vote.value === 1).length;
      const downVotes = votes.filter((vote) => vote.value === -1).length;

      return {
        targetType,
        targetId,
        upVotes,
        downVotes,
        score: upVotes - downVotes,
      };
    })
    .catch((error) => {
      error.status = 500;
      error.message = "Failed to fetch votes.";
      error.data = null;
      throw error;
    });
}

module.exports = {
  createAnswer,
  getVotes,
  voteOnTarget,
};
