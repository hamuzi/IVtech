import "./StatusMessage.css";

function StatusMessage({ message, variant = "info" }) {
  if (!message) {
    return null;
  }

  return <div className={`status-message status-message--${variant}`}>{message}</div>;
}

export default StatusMessage;
