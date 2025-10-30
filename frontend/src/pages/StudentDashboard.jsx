import React from "react";
import WebcamCapture from "../components/WebcamCapture";
import "../App.css";

export default function StudentDashboard() {
  return (
    <div className="fullscreen">
      <div className="card">
        <h2>Student Dashboard</h2>
        <p>Click your photo for attendance verification</p>
        <WebcamCapture />
      </div>
    </div>
  );
}
