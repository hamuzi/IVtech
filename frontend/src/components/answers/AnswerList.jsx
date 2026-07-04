import AnswerCard from "./AnswerCard";
import "./AnswerList.css";

function AnswerList({ activeVoteId, answers, onVote }) {
  return (
    <section className="answer-list">
      <div className="answer-list__header">
        <h2>Answers</h2>
        <span>{answers.length} total</span>
      </div>

      {!answers.length ? (
        <div className="answer-list__empty">
          No answers yet. Be the first person to help solve this one.
        </div>
      ) : (
        answers.map((answer) => (
          <AnswerCard
            activeVoteId={activeVoteId}
            answer={answer}
            key={answer._id}
            onVote={onVote}
          />
        ))
      )}
    </section>
  );
}

export default AnswerList;
