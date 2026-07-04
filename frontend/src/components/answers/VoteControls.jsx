import "./VoteControls.css";

function VoteControls({ isBusy, onVote, score, targetId }) {
  return (
    <div className="vote-controls">
      <button
        className="vote-controls__button"
        disabled={isBusy}
        onClick={() => onVote(targetId, 1)}
        type="button"
      >
        ▲
      </button>
      <span className="vote-controls__score">{score}</span>
      <button
        className="vote-controls__button"
        disabled={isBusy}
        onClick={() => onVote(targetId, -1)}
        type="button"
      >
        ▼
      </button>
    </div>
  );
}

export default VoteControls;
