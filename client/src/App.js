import React, { useState } from "react";
import axios from "axios";
import "./App.css";

function App() {
  const [goal, setGoal] = useState("");
  const [meals, setMeals] = useState("");
  const [suggestion, setSuggestion] = useState("");

  const handleSubmit = async () => {
    try {
      const res = await axios.post("http://127.0.0.1:8000/analyze", {
        goal,
        meals_today: meals
      });
      setSuggestion(res.data.suggestion);
    } catch (err) {
      console.error("Error:", err);
      setSuggestion("Something went wrong! Is the backend running?");
    }
  };

  return (
    <div className="App" style={{ padding: "20px", maxWidth: "600px", margin: "auto" }}>
      <h1>🥗 AI Diet Assistant</h1>

      <label><strong>Your Health Goal:</strong></label><br />
      <textarea
        rows="3"
        placeholder="e.g., Lose 5kg in 2 months, avoid sugar, eat 1800 calories"
        value={goal}
        onChange={(e) => setGoal(e.target.value)}
        style={{ width: "100%", marginBottom: "10px" }}
      />

      <label><strong>What Have You Eaten Today?</strong></label><br />
      <textarea
        rows="5"
        placeholder="e.g., Oats with milk, 1 boiled egg, rice & curry"
        value={meals}
        onChange={(e) => setMeals(e.target.value)}
        style={{ width: "100%", marginBottom: "10px" }}
      />

      <button onClick={handleSubmit} style={{ padding: "10px 20px" }}>
        Analyze Diet
      </button>

      {suggestion && (
        <div style={{ marginTop: "20px", backgroundColor: "#f0f0f0", padding: "15px", borderRadius: "8px" }}>
          <h3>🔍 Assistant Suggestion:</h3>
          <p>{suggestion}</p>
        </div>
      )}
    </div>
  );
}

export default App;

