const mongoose = require("mongoose");

const Answer = require("../models/Answer");
const Question = require("../models/Question");
const Vote = require("../models/Vote");

/* Create a new question for the authenticated user. */
function createQuestion(payload) {
  const title = (payload.title || "").trim();
  const body = (payload.body || "").trim();

  if (!title || !body) {
    const error = new Error("Title and body are required.");
    error.status = 400;
    error.data = {
      title: Boolean(title),
      body: Boolean(body),
    };
    return Promise.reject(error);
  }

  return Question.create({
    title,
    body,
    tags: normalizeTags(payload.tags),
    createdBy: payload.userId,
  })
    .then((question) =>
      Question.findById(question._id).populate(
        "createdBy",
        "nickname fullName email"
      )
    )
    .then((question) => question)
    .catch((error) => {
      if (error.status) {
        throw error;
      }

      error.status = 500;
      error.message = "Failed to create question.";
      error.data = null;
      throw error;
    });
}

/* Return questions sorted from newest to oldest, optionally filtered by tags. */
function getQuestions(filters = {}) {
  const tags = parseTagFilters(filters.tags);
  const query = tags.length
    ? {
        tags: { $all: tags },
      }
    : {};

  return Question.find(query)
    .sort({ createdAt: -1 })
    .populate("createdBy", "nickname fullName email")
    .then((questions) => questions)
    .catch((error) => {
      error.status = 500;
      error.message = "Failed to fetch questions.";
      error.data = null;
      throw error;
    });
}

/* Return one question together with its ranked answers. */
function getQuestionWithAnswers(questionId) {
  if (!mongoose.Types.ObjectId.isValid(questionId)) {
    const error = new Error("A valid questionId is required.");
    error.status = 400;
    error.data = {
      questionId,
    };
    return Promise.reject(error);
  }

  return Question.findById(questionId)
    .populate("createdBy", "nickname fullName email")
    .then((question) => {
      if (!question) {
        const error = new Error("Question not found.");
        error.status = 404;
        error.data = {
          questionId,
        };
        throw error;
      }

      return Answer.find({ questionId })
        .sort({ createdAt: 1 })
        .populate("createdBy", "nickname fullName email")
        .then((answers) =>
          rankAnswersByVotes(answers).then((rankedAnswers) => ({
            question,
            answers: rankedAnswers,
          }))
        );
    })
    .catch((error) => {
      if (error.status) {
        throw error;
      }

      error.status = 500;
      error.message = "Failed to fetch question answers.";
      error.data = null;
      throw error;
    });
}

/* Normalize tags before saving them with a question. */
function normalizeTags(tags) {
  if (!Array.isArray(tags)) {
    return [];
  }

  return tags
    .map((tag) => String(tag || "").trim().toLowerCase())
    .filter(Boolean);
}

/* Parse tag filters from query input and normalize them for searching. */
function parseTagFilters(tags) {
  if (Array.isArray(tags)) {
    return normalizeTags(tags);
  }

  if (typeof tags === "string") {
    return normalizeTags(tags.split(","));
  }

  return [];
}

/* Convert an answer into plain response data with vote totals attached. */
function buildRankedAnswer(answer, voteSummary) {
  const answerData =
    typeof answer.toObject === "function" ? answer.toObject() : { ...answer };

  return {
    ...answerData,
    upVotes: voteSummary.upVotes,
    downVotes: voteSummary.downVotes,
    score: voteSummary.score,
  };
}

/* Rank question answers from best to worst using their vote totals. */
function rankAnswersByVotes(answers) {
  const answerIds = answers.map((answer) => answer._id);

  if (!answerIds.length) {
    return Promise.resolve([]);
  }

  return Vote.find({
    targetType: "answer",
    targetId: { $in: answerIds },
  })
    .then((votes) => {
      const voteMap = votes.reduce((summary, vote) => {
        const key = String(vote.targetId);

        if (!summary[key]) {
          summary[key] = {
            upVotes: 0,
            downVotes: 0,
            score: 0,
          };
        }

        if (vote.value === 1) {
          summary[key].upVotes += 1;
        }

        if (vote.value === -1) {
          summary[key].downVotes += 1;
        }

        summary[key].score += vote.value;

        return summary;
      }, {});

      return answers
        .map((answer) => {
          const key = String(answer._id);
          const voteSummary = voteMap[key] || {
            upVotes: 0,
            downVotes: 0,
            score: 0,
          };

          return buildRankedAnswer(answer, voteSummary);
        })
        .sort((leftAnswer, rightAnswer) => {
          if (rightAnswer.score !== leftAnswer.score) {
            return rightAnswer.score - leftAnswer.score;
          }

          if (rightAnswer.upVotes !== leftAnswer.upVotes) {
            return rightAnswer.upVotes - leftAnswer.upVotes;
          }

          return new Date(leftAnswer.createdAt || 0) - new Date(rightAnswer.createdAt || 0);
        });
    });
}

module.exports = {
  buildRankedAnswer,
  createQuestion,
  getQuestionWithAnswers,
  getQuestions,
  normalizeTags,
  parseTagFilters,
  rankAnswersByVotes,
};
