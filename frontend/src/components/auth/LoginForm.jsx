import { useState } from "react";

import StatusMessage from "../common/StatusMessage";
import "./LoginForm.css";

const INITIAL_FORM = {
  email: "",
  password: "",
};

function LoginForm({ errorMessage, isSubmitting, onSubmit }) {
  const [formState, setFormState] = useState(INITIAL_FORM);

  function handleChange(event) {
    const { name, value } = event.target;
    setFormState((currentState) => ({
      ...currentState,
      [name]: value,
    }));
  }

  function handleSubmit(event) {
    event.preventDefault();
    onSubmit(formState);
  }

  return (
    <form className="login-form" onSubmit={handleSubmit}>
      <div className="login-form__panel">
        <h2>Login</h2>
        <p>Use one of the seeded developer accounts to enter the platform.</p>

        <StatusMessage message={errorMessage} variant="error" />

        <label className="login-form__field">
          <span>Email</span>
          <input
            autoComplete="email"
            name="email"
            onChange={handleChange}
            placeholder="dina@ivoverflow.dev"
            required
            type="email"
            value={formState.email}
          />
        </label>

        <label className="login-form__field">
          <span>Password</span>
          <input
            autoComplete="current-password"
            name="password"
            onChange={handleChange}
            placeholder="Enter your password"
            required
            type="password"
            value={formState.password}
          />
        </label>

        <button className="login-form__submit" disabled={isSubmitting} type="submit">
          {isSubmitting ? "Signing in..." : "Sign in"}
        </button>

        <div className="login-form__seed">
          <strong>example users (already inserted in the database)</strong>
          <p>`dina@ivoverflow.dev / Dina123!`</p>
          <p>`sam@ivoverflow.dev / Sam123!`</p>
          <p>`noa@ivoverflow.dev / Noa123!`</p>
        </div>
      </div>
    </form>
  );
}

export default LoginForm;
