import { useState } from "react";

import "./AnswerForm.css";

const INITIAL_FORM = {
  body: "",
};

function AnswerForm({ isSubmitting, onSubmit }) {
  const [formState, setFormState] = useState(INITIAL_FORM);

  function handleChange(event) {
    setFormState({ body: event.target.value });
  }

  async function handleSubmit(event) {
    event.preventDefault();
    const isSuccessful = await onSubmit(formState);

    if (isSuccessful) {
      setFormState(INITIAL_FORM);
    }
  }

  return (
    <form className="answer-form" onSubmit={handleSubmit}>
      <div className="answer-form__card">
        <h2>Your answer</h2>
        <p>Share the fix, the reasoning, and anything the next developer should avoid.</p>

        <textarea
          name="body"
          onChange={handleChange}
          placeholder="Walk through the solution step by step."
          required
          rows="10"
          value={formState.body}
        />

        <button className="answer-form__submit" disabled={isSubmitting} type="submit">
          {isSubmitting ? "Submitting..." : "Submit answer"}
        </button>
      </div>
    </form>
  );
}

export default AnswerForm;
