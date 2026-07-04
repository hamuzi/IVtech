import { useEffect, useState } from "react";

import "./QuestionTagSearch.css";

function QuestionTagSearch({ activeTags, isLoading, onApply, onClear }) {
  const [inputValue, setInputValue] = useState(activeTags.join(", "));

  useEffect(() => {
    setInputValue(activeTags.join(", "));
  }, [activeTags]);

  function handleSubmit(event) {
    event.preventDefault();
    onApply(inputValue);
  }

  function handleClear() {
    setInputValue("");
    onClear();
  }

  return (
    <form className="question-tag-search" onSubmit={handleSubmit}>
      <div className="question-tag-search__card">
        <div className="question-tag-search__copy">
          <p className="question-tag-search__eyebrow">Filter by category</p>
          <h2>Search questions by tags</h2>
          <p>
            Narrow the feed with one or more tags such as `express`, `jwt`, or `node`.
          </p>
        </div>

        <div className="question-tag-search__controls">
          <input
            onChange={(event) => setInputValue(event.target.value)}
            placeholder="express, jwt"
            value={inputValue}
          />
          <button disabled={isLoading} type="submit">
            {isLoading ? "Searching..." : "Search"}
          </button>
          <button
            className="question-tag-search__clear"
            onClick={handleClear}
            type="button"
          >
            Clear
          </button>
        </div>

        {activeTags.length ? (
          <div className="question-tag-search__tags">
            {activeTags.map((tag) => (
              <span key={tag}>{tag}</span>
            ))}
          </div>
        ) : null}
      </div>
    </form>
  );
}

export default QuestionTagSearch;
