import { Navigate, Route, Routes } from "react-router-dom";

import LoginPage from "./components/auth/LoginPage";
import LoadingState from "./components/common/LoadingState";
import ProtectedRoute from "./components/common/ProtectedRoute";
import AppLayout from "./components/layout/AppLayout";
import QuestionDetailsPage from "./components/questions/QuestionDetailsPage";
import QuestionsPage from "./components/questions/QuestionsPage";
import { useAuth } from "./context/AuthContext";
import "./App.css";

function HomeRedirect() {
  const { isAuthenticated, isRestoring } = useAuth();

  if (isRestoring) {
    return <LoadingState message="Checking your session..." />;
  }

  return <Navigate to={isAuthenticated ? "/questions" : "/login"} replace />;
}

function App() {
  return (
    <div className="app-shell">
      <Routes>
        <Route path="/" element={<HomeRedirect />} />
        <Route path="/login" element={<LoginPage />} />
        <Route
          path="/questions"
          element={
            <ProtectedRoute>
              <AppLayout>
                <QuestionsPage />
              </AppLayout>
            </ProtectedRoute>
          }
        />
        <Route
          path="/questions/:questionId"
          element={
            <ProtectedRoute>
              <AppLayout>
                <QuestionDetailsPage />
              </AppLayout>
            </ProtectedRoute>
          }
        />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </div>
  );
}

export default App;
