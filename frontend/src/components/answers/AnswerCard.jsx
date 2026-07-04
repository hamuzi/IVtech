import VoteControls from "./VoteControls";
import "./AnswerCard.css";

function AnswerCard({ activeVoteId, answer, onVote }) {
  return (
    <article className="answer-card">
      <VoteControls
        isBusy={activeVoteId === answer._id}
        onVote={onVote}
        score={answer.score}
        targetId={answer._id}
      />

      <div className="answer-card__body">
        <div className="answer-card__meta">
          <span>{answer.createdBy?.nickname || "unknown"}</span>
          <span>{new Date(answer.createdAt).toLocaleString()}</span>
        </div>
        <p>{answer.body}</p>
        <div className="answer-card__footer">
          <span>{answer.upVotes} upvotes</span>
          <span>{answer.downVotes} downvotes</span>
        </div>
      </div>
    </article>
  );
}

export default AnswerCard;
