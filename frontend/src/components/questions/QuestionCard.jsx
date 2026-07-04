import { Link } from "react-router-dom";

import "./QuestionCard.css";

function QuestionCard({ onTagSelect, question }) {
  function handleTagClick(event, tag) {
    event.preventDefault();
    event.stopPropagation();
    onTagSelect(tag);
  }

  return (
    <Link className="question-card" to={`/questions/${question._id}`}>
      <div className="question-card__meta">
        <span>{question.createdBy?.nickname || "unknown"}</span>
        <span>{new Date(question.createdAt).toLocaleString()}</span>
      </div>
      <h3>{question.title}</h3>
      <p>{question.body}</p>
      <div className="question-card__tags">
        {question.tags?.map((tag) => (
          <button
            key={`${question._id}-${tag}`}
            onClick={(event) => handleTagClick(event, tag)}
            type="button"
          >
            {tag}
          </button>
        ))}
      </div>
    </Link>
  );
}

export default QuestionCard;
