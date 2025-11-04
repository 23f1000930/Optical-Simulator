import React from "react";
import laserImg from "./c-laser1.png"; // place image in src/ folder

const Laser = () => {
  return (
    <div
      style={{
        display: "flex",
        alignItems: "center",
        height: "100vh",
        backgroundColor: "#1e1e1e",
        overflow: "hidden",
        padding: "0 20px",
      }}
    >
      {/* Laser Source Image */}
      <img
        src={laserImg}
        alt="Laser Source"
        style={{
          height: "120px",
          objectFit: "contain",
          marginRight: "0",
        }}
      />

      {/* Laser Beam */}
      <div
        style={{
          flex: 1,
          height: "8px",
          background: "linear-gradient(to right, red, #ff5555, rgba(255,0,0,0))",
          boxShadow: "0 0 25px 5px red",
        }}
      ></div>
    </div>
  );
};

export default Laser;
