const questionsService = require("../services/questionsService");

/* Handle the endpoint that creates a new question. */
async function createQuestion(req, res, next) {
  try {
    const question = await questionsService.createQuestion({
      ...req.body,
      userId: req.user.userId,
    });

    res.status(201).json(question);
  } catch (error) {
    next(error);
  }
}

/* Handle the endpoint that returns the question feed. */
async function getQuestions(req, res, next) {
  try {
    const questions = await questionsService.getQuestions({
      tags: req.query.tags,
    });
    res.status(200).json(questions);
  } catch (error) {
    next(error);
  }
}

/* Handle the endpoint that returns one question with its answers. */
async function getQuestionAnswer(req, res, next) {
  try {
    const questionData = await questionsService.getQuestionWithAnswers(
      req.query.questionId
    );

    res.status(200).json(questionData);
  } catch (error) {
    next(error);
  }
}

module.exports = {
  createQuestion,
  getQuestionAnswer,
  getQuestions,
};
