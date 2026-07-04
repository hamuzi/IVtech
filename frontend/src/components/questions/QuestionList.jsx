import LoadingState from "../common/LoadingState";
import QuestionCard from "./QuestionCard";
import "./QuestionList.css";

function QuestionList({ activeTags, isLoading, onTagSelect, questions }) {
  if (isLoading) {
    return <LoadingState message="Loading questions..." />;
  }

  if (!questions.length) {
    return (
      <div className="question-list__empty">
        {activeTags.length
          ? `No questions found for: ${activeTags.join(", ")}.`
          : "No questions yet. Be the first developer to start the thread."}
      </div>
    );
  }

  return (
    <div className="question-list">
      {questions.map((question) => (
        <QuestionCard
          key={question._id}
          onTagSelect={onTagSelect}
          question={question}
        />
      ))}
    </div>
  );
}

export default QuestionList;
