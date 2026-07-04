const express = require("express");

const questionsController = require("../controllers/questionsController");
const { authenticateToken } = require("../middleware/authMiddleware");

const router = express.Router();

router.use(authenticateToken);

/* GET /getQuestions - return all questions for authenticated users. */
router.get("/getQuestions", questionsController.getQuestions);

/* POST /createQuestion - create a new tagged question. */
router.post("/createQuestion", questionsController.createQuestion);

/* GET /getQuestionAnswer - return one question with its answers. */
router.get("/getQuestionAnswer", questionsController.getQuestionAnswer);

module.exports = router;
