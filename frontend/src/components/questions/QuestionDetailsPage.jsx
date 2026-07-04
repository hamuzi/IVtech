import { useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";

import { useAuth } from "../../context/AuthContext";
import { createAnswer, voteOnAnswer } from "../../services/answerService";
import { getQuestionDetails } from "../../services/questionService";
import LoadingState from "../common/LoadingState";
import StatusMessage from "../common/StatusMessage";
import AnswerForm from "../answers/AnswerForm";
import AnswerList from "../answers/AnswerList";
import "./QuestionDetailsPage.css";

function QuestionDetailsPage() {
  const { questionId } = useParams();
  const { logout } = useAuth();
  const navigate = useNavigate();
  const [questionData, setQuestionData] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [isSubmittingAnswer, setIsSubmittingAnswer] = useState(false);
  const [activeVoteId, setActiveVoteId] = useState("");
  const [errorMessage, setErrorMessage] = useState("");
  const [successMessage, setSuccessMessage] = useState("");

  function handleProtectedError(error) {
    if (error.status === 401) {
      logout();
      navigate("/login", { replace: true });
      return true;
    }

    return false;
  }

  async function loadQuestion() {
    setIsLoading(true);
    setErrorMessage("");

    try {
      const data = await getQuestionDetails(questionId);
      setQuestionData(data);
    } catch (error) {
      if (!handleProtectedError(error)) {
        setErrorMessage(error.message);
      }
    } finally {
      setIsLoading(false);
    }
  }

  useEffect(() => {
    loadQuestion();
  }, [questionId]);

  async function handleAnswerSubmit(formValues) {
    setIsSubmittingAnswer(true);
    setErrorMessage("");
    setSuccessMessage("");

    try {
      await createAnswer({
        questionId,
        body: formValues.body,
      });

      setSuccessMessage("Answer submitted successfully.");
      await loadQuestion();
      return true;
    } catch (error) {
      if (!handleProtectedError(error)) {
        setErrorMessage(error.message);
      }
      return false;
    } finally {
      setIsSubmittingAnswer(false);
    }
  }

  async function handleVote(answerId, value) {
    setActiveVoteId(answerId);
    setErrorMessage("");

    try {
      await voteOnAnswer(answerId, value);
      await loadQuestion();
    } catch (error) {
      if (!handleProtectedError(error)) {
        setErrorMessage(error.message);
      }
    } finally {
      setActiveVoteId("");
    }
  }

  if (isLoading) {
    return <LoadingState message="Loading the question thread..." />;
  }

  if (!questionData?.question) {
    return (
      <div className="question-details-page">
        <StatusMessage message={errorMessage || "Question not found."} variant="error" />
      </div>
    );
  }

  const { question, answers } = questionData;

  return (
    <div className="question-details-page">
      <Link className="question-details-page__back" to="/questions">
        Back to all questions
      </Link>

      <section className="question-details-page__question">
        <div className="question-details-page__meta">
          <span>{question.createdBy?.nickname || "unknown"}</span>
          <span>{new Date(question.createdAt).toLocaleString()}</span>
        </div>
        <h1>{question.title}</h1>
        <p>{question.body}</p>
        <div className="question-details-page__tags">
          {question.tags?.map((tag) => (
            <span key={`${question._id}-${tag}`}>{tag}</span>
          ))}
        </div>
      </section>

      <StatusMessage message={errorMessage} variant="error" />
      <StatusMessage message={successMessage} variant="success" />

      <div className="question-details-page__grid">
        <AnswerList
          activeVoteId={activeVoteId}
          answers={answers}
          onVote={handleVote}
        />
        <AnswerForm
          isSubmitting={isSubmittingAnswer}
          onSubmit={handleAnswerSubmit}
        />
      </div>
    </div>
  );
}

export default QuestionDetailsPage;
