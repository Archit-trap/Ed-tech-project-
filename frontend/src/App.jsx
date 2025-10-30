import React, { useState } from "react";
import LoginPage from "./pages/Login";
import StudentDashboard from "./pages/StudentDashboard";
import "./App.css";

function App() {
  const [loggedIn, setLoggedIn] = useState(false);
  return (
    <div className="app-container">
      {loggedIn ? (
        <StudentDashboard />
      ) : (
        <LoginPage onLogin={() => setLoggedIn(true)} />
      )}
    </div>
  );
}

export default App;
