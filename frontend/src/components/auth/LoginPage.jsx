import { Navigate, useLocation, useNavigate } from "react-router-dom";
import { useState } from "react";

import { useAuth } from "../../context/AuthContext";
import LoadingState from "../common/LoadingState";
import LoginForm from "./LoginForm";
import "./LoginPage.css";

function LoginPage() {
  const { isAuthenticated, isRestoring, login } = useAuth();
  const [errorMessage, setErrorMessage] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const navigate = useNavigate();
  const location = useLocation();

  if (isRestoring) {
    return <LoadingState message="Preparing the login screen..." />;
  }

  if (isAuthenticated) {
    return <Navigate to="/questions" replace />;
  }

  async function handleLogin(credentials) {
    setErrorMessage("");
    setIsSubmitting(true);

    try {
      await login(credentials);
      navigate(location.state?.from?.pathname || "/questions", { replace: true });
    } catch (error) {
      setErrorMessage(error.message);
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <div className="login-page">
      <section className="login-page__hero">
        <p className="login-page__eyebrow">Developer support, distilled.</p>
        <h1>Sign in to ask sharper questions and surface the best answers.</h1>
      </section>

      <LoginForm
        errorMessage={errorMessage}
        isSubmitting={isSubmitting}
        onSubmit={handleLogin}
      />
    </div>
  );
}

export default LoginPage;
