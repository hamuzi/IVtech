import "./LoadingState.css";

function LoadingState({ message }) {
  return (
    <div className="loading-state">
      <div className="loading-state__spinner" />
      <p className="loading-state__message">{message}</p>
    </div>
  );
}

export default LoadingState;
