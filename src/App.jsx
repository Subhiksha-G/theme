import React, { useState } from "react";
import "./App.css";

const App = () => {
  const [theme, setTheme] = useState("light");

  const lightTheme = () => {
    console.log("light theme");
    setTheme("light");
  };

  const darkTheme = () => {
    console.log("dark theme");
    setTheme("dark");
  };

  return (
    <>
      <div className={`theme-container ${theme}`}>
        <div className="btn-container">
          <button id="light" onClick={lightTheme}>
            Light
          </button>
          <button id="dark" onClick={darkTheme}>
            Dark
          </button>
        </div>
      </div>
    </>
  );
};

export default App;
