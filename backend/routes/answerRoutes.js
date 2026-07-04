const express = require("express");

const answerController = require("../controllers/answerController");
const { authenticateToken } = require("../middleware/authMiddleware");

const router = express.Router();

router.use(authenticateToken);

/* POST /answer - create a new answer for an existing question. */
router.post("/answer", answerController.answerQuestion);

/* POST /vote - create or update a vote for a question or answer. */
router.post("/vote", answerController.vote);

/* GET /getVotes - return vote totals for a question or answer. */
router.get("/getVotes", answerController.getVotes);

module.exports = router;
