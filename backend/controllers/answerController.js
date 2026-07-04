const answerService = require("../services/answerService");

/* Handle the endpoint that creates a new answer for a question. */
async function answerQuestion(req, res, next) {
  try {
    const answer = await answerService.createAnswer({
      ...req.body,
      userId: req.user.userId,
    });

    res.status(201).json(answer);
  } catch (error) {
    next(error);
  }
}

/* Handle the endpoint that creates or updates a vote. */
async function vote(req, res, next) {
  try {
    const savedVote = await answerService.voteOnTarget({
      ...req.body,
      userId: req.user.userId,
    });

    res.status(200).json(savedVote);
  } catch (error) {
    next(error);
  }
}

/* Handle the endpoint that returns vote totals for a target. */
async function getVotes(req, res, next) {
  try {
    const voteSummary = await answerService.getVotes(req.query);
    res.status(200).json(voteSummary);
  } catch (error) {
    next(error);
  }
}

module.exports = {
  answerQuestion,
  getVotes,
  vote,
};
