import { useState } from "react";
import "./styles/app.css";

import Bottle from "./components/bottle.jsx";
import Calendar from "./components/calendar.jsx";

function App() {
  return (
    <div className="app">
      
      <div className="home-layout">
        <Bottle />
        <Calendar />
      </div>

    </div>
  );
}

export default App;