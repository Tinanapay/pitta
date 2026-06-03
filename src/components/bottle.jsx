import { useState } from "react";
import "../styles/bottle.css";

function Bottle() {
  const [fill, setFill] = useState(20);

  return (
    <div className="bottle-wrapper">
      <div className="bottle">

        <div
          className="liquid"
          style={{ height: `${fill}%` }}
        >
          <div className="waves" />

       <div className="liquid" >
     
        
        {/* 🫧 bubbles */}
        <span className="bubble b1"></span>
        <span className="bubble b2"></span>
        <span className="bubble b3"></span>
        <span className="bubble b4"></span>
        <span className="bubble b5"></span>
        <span className="bubble b6"></span>
        <span className="bubble b7"></span>
        <span className="bubble b8"></span>
           <div className="waves" />
      </div>
 
        </div>
      </div>

      <div className="controls">
        <button onClick={() => setFill(fill + 10)}>➕</button>
        <button onClick={() => setFill(fill - 10)}>➖</button>
      </div>
    </div>
  );
}

export default Bottle;