import React, { useRef, useState } from "react";
import Webcam from "react-webcam";
import "../App.css";

export default function WebcamCapture() {
  const webcamRef = useRef(null);
  const [imgSrc, setImgSrc] = useState(null);

  const capture = async () => {
    const imageSrc = webcamRef.current.getScreenshot();
    setImgSrc(imageSrc);

    const res = await fetch("http://127.0.0.1:5000/upload", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ image: imageSrc }),
    });
    const data = await res.json();
    console.log("Backend response:", data);
  };

  return (
    <div className="webcam-container">
      <Webcam
        audio={false}
        ref={webcamRef}
        mirrored={true}
        screenshotFormat="image/jpeg"
        className="webcam"
        videoConstraints={{ width: 320, height: 240, facingMode: "user" }}
      />
      <button onClick={capture}>Capture Photo</button>
      {imgSrc && (
        <img
          src={imgSrc}
          alt="Captured"
          style={{
            marginTop: "10px",
            borderRadius: "12px",
            width: "320px",
            height: "240px",
          }}
        />
      )}
    </div>
  );
}
