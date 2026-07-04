import { useState } from "react";

import "./CreateQuestionForm.css";

const INITIAL_FORM = {
  title: "",
  body: "",
  tags: "",
};

function CreateQuestionForm({ isSubmitting, onSubmit }) {
  const [formState, setFormState] = useState(INITIAL_FORM);

  function handleChange(event) {
    const { name, value } = event.target;
    setFormState((currentState) => ({
      ...currentState,
      [name]: value,
    }));
  }

  async function handleSubmit(event) {
    event.preventDefault();
    const isSuccessful = await onSubmit(formState);

    if (isSuccessful) {
      setFormState(INITIAL_FORM);
    }
  }

  return (
    <form className="create-question-form" onSubmit={handleSubmit}>
      <div className="create-question-form__card">
        <h2>Ask a question</h2>
        <p>Turn a current blocker into a reusable team answer.</p>

        <label className="create-question-form__field">
          <span>Title</span>
          <input
            name="title"
            onChange={handleChange}
            placeholder="ask a question..."
            required
            value={formState.title}
          />
        </label>

        <label className="create-question-form__field">
          <span>Details</span>
          <textarea
            name="body"
            onChange={handleChange}
            placeholder="Describe the issue, expected behavior, and what you already tried."
            required
            rows="7"
            value={formState.body}
          />
        </label>

        <label className="create-question-form__field">
          <span>Categories / tags</span>
          <input
            name="tags"
            onChange={handleChange}
            placeholder="put some tags to help others find your question with comma between each tag"
            value={formState.tags}
          />
        </label>

        <button className="create-question-form__submit" disabled={isSubmitting} type="submit">
          {isSubmitting ? "Publishing..." : "Publish question"}
        </button>
      </div>
    </form>
  );
}

export default CreateQuestionForm;
