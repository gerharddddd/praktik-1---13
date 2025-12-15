import React, { useState } from "react";
import "./App.css";
import Counter from "./Counter";
import UserForm from "./UserForm";

function App() {
  const [activeTab, setActiveTab] = useState("counter");

  return (
    <div className="app-container">
      <header>
        <h1>State Management dengan useState</h1>
        <div className="tab-buttons">
          <button
            className={activeTab === "counter" ? "active" : ""}
            onClick={() => setActiveTab("counter")}
          >
            Counter App
          </button>
          <button
            className={activeTab === "userform" ? "active" : ""}
            onClick={() => setActiveTab("userform")}
          >
            User Form
          </button>
        </div>
      </header>

      <main>
        {activeTab === "counter" && <Counter />}
        {activeTab === "userform" && <UserForm />}
      </main>
    </div>
  );
}

export default App;