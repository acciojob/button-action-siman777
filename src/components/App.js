import React, { useState } from "react";
import "./../styles/App.css";

const App = () => {
  const [hide, setHide] = useState(true);

  function handleClick() {
    setHide(prev => !prev);
  }

  return (
    <div className="App" id="main">
      <p id="para" className={hide ? "hide" : ""}>
        "Hello, I've learnt to use the full-stack evaluation tool. This makes me so happy".
      </p>

      <button id="click" onClick={handleClick}>
        {hide ? "show" : "hide"}
      </button>
    </div>
  );
};

export default App;