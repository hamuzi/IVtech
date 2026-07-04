import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

import { useAuth } from "../../context/AuthContext";
import { createQuestion, getQuestions } from "../../services/questionService";
import StatusMessage from "../common/StatusMessage";
import CreateQuestionForm from "./CreateQuestionForm";
import QuestionList from "./QuestionList";
import QuestionTagSearch from "./QuestionTagSearch";
import "./QuestionsPage.css";

function QuestionsPage() {
  const [questions, setQuestions] = useState([]);
  const [activeTags, setActiveTags] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");
  const [successMessage, setSuccessMessage] = useState("");
  const { logout } = useAuth();
  const navigate = useNavigate();

  function handleProtectedError(error) {
    if (error.status === 401) {
      logout();
      navigate("/login", { replace: true });
      return true;
    }

    return false;
  }

  function parseTagInput(tagInput) {
    return String(tagInput || "")
      .split(",")
      .map((tag) => tag.trim().toLowerCase())
      .filter(Boolean);
  }

  async function loadQuestions(tags = activeTags) {
    setIsLoading(true);
    setErrorMessage("");

    try {
      const fetchedQuestions = await getQuestions(tags);
      setQuestions(fetchedQuestions);
    } catch (error) {
      if (!handleProtectedError(error)) {
        setErrorMessage(error.message);
      }
    } finally {
      setIsLoading(false);
    }
  }

  useEffect(() => {
    loadQuestions(activeTags);
  }, []);

  async function handleCreateQuestion(formValues) {
    setIsSubmitting(true);
    setSuccessMessage("");
    setErrorMessage("");

    try {
      const tags = formValues.tags
        .split(",")
        .map((tag) => tag.trim())
        .filter(Boolean);

      await createQuestion({
        title: formValues.title,
        body: formValues.body,
        tags,
      });

      setSuccessMessage("Question created successfully.");
      await loadQuestions(activeTags);
      return true;
    } catch (error) {
      if (!handleProtectedError(error)) {
        setErrorMessage(error.message);
      }
      return false;
    } finally {
      setIsSubmitting(false);
    }
  }

  async function handleSearchApply(tagInput) {
    const parsedTags = parseTagInput(tagInput);
    setSuccessMessage("");
    setActiveTags(parsedTags);
    await loadQuestions(parsedTags);
  }

  async function handleSearchClear() {
    setSuccessMessage("");
    setActiveTags([]);
    await loadQuestions([]);
  }

  async function handleTagSelect(tag) {
    const parsedTags = parseTagInput(tag);
    setSuccessMessage("");
    setActiveTags(parsedTags);
    await loadQuestions(parsedTags);
  }

  return (
    <div className="questions-page">
      <section className="questions-page__hero">
        <div>
          <p className="questions-page__eyebrow">Knowledge board</p>
          <h1>Post a question. Capture the fix. Help the next developer faster.</h1>
        </div>
        <div className="questions-page__stats">
          <span>{questions.length}</span>
          <p>Questions currently in the feed.</p>
        </div>
      </section>

      <QuestionTagSearch
        activeTags={activeTags}
        isLoading={isLoading}
        onApply={handleSearchApply}
        onClear={handleSearchClear}
      />

      <div className="questions-page__grid">
        <div className="questions-page__column">
          <StatusMessage message={errorMessage} variant="error" />
          <StatusMessage message={successMessage} variant="success" />
          <QuestionList
            activeTags={activeTags}
            isLoading={isLoading}
            onTagSelect={handleTagSelect}
            questions={questions}
          />
        </div>

        <div className="questions-page__column questions-page__column--sticky">
          <CreateQuestionForm
            isSubmitting={isSubmitting}
            onSubmit={handleCreateQuestion}
          />
        </div>
      </div>
    </div>
  );
}

export default QuestionsPage;
