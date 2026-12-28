import React, { useRef, useState } from "react";
import './../styles/App.css';

const App = () => {
  const [hide,setHide]=useState(false);
  const reference=useRef(null);
  function handleClick(){
    reference.current.hidden=!reference.current.hidden;
    setHide(prev=>!prev);
  }
  return (
    <div className="App" id="main">
      <p id="para" ref={reference}>"Hello, I've learnt to use the full-stack evaluation tool. This makes me so happy".</p>
      <button id="click" onClick={handleClick}>{hide?"show":"hide"}</button>
    </div>
  );
}

export default App
