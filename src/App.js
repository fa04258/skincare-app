import React, { useState } from "react";
import "./App.css";

function App() {
  const [activePage, setActivePage] = useState("home"); // Track current tab
  const [username, setUsername] = useState("");
  const [loggedIn, setLoggedIn] = useState(false);
  const [skinType, setSkinType] = useState("");
  const [remedy, setRemedy] = useState("💡 Choose your skin type to get started.");
  const [preview, setPreview] = useState(null);

  const [loading, setLoading] = useState(false);
  const [history, setHistory] = useState([]);
  const [darkMode, setDarkMode] = useState(false);
  const [error, setError] = useState("");

  // Handle login
  const handleLogin = (e) => {
    e.preventDefault();
    if (!username.trim()) {
      setError("⚠️ Please enter your name 😊");
      return;
    }
    setError("");
    setLoggedIn(true);
  };

  // Suggest remedy
  const suggestRemedy = () => {
    if (!skinType) {
      setError("⚠️ Please select your skin type first!");
      return;
    }
    setError("");
    setLoading(true);

    setTimeout(() => {
      let text = "";
      switch (skinType) {
        case "oily":
          text = "🍋 Lemon and honey mask twice a week helps reduce oiliness.";
          break;
        case "dry":
          text = "🥥 Coconut oil & aloe vera at night deeply hydrates dry skin.";
          break;
        case "sensitive":
          text = "🥒 Cucumber and rose water calms sensitive skin.";
          break;
        case "combination":
          text = "🍵 Green tea on T-zone, aloe on dry parts balances skin.";
          break;
        case "normal":
          text = "🌞 Just maintain with gentle cleanser and SPF. Lucky you!";
          break;
        default:
          text = "⚠️ Unknown skin type!";
      }
      setRemedy(text);
      setHistory((prev) => [...prev, text]);
      setLoading(false);
    }, 1200);
  };

  // Reset
  const resetForm = () => {
    setUsername("");
    setLoggedIn(false);
    setSkinType("");
    setRemedy("💡 Choose your skin type to get started.");
    setPreview(null);
    setHistory([]);
    setError("");
    setActivePage("home");
  };

  // Handle image preview
  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => setPreview(reader.result);
    reader.readAsDataURL(file);
  };

  return (
    <div className={`container ${darkMode ? "dark" : ""}`}>
      <div className="emoji-title">🌟 Welcome to SkinCare!</div>

      {!loggedIn ? (
        <form onSubmit={handleLogin}>
          <input
            type="text"
            value={username}
            placeholder="Enter your name ✍️"
            onChange={(e) => setUsername(e.target.value)}
          />
          <button type="submit">Login 🚪</button>
          {error && <p className="error">{error}</p>}
        </form>
      ) : (
        <div>
          <h2>Welcome, {username}! 👋</h2>

          {/* 🔹 Navigation Bar */}
          <nav className="navbar">
            <button onClick={() => setActivePage("home")}>🏠 Home</button>
            <button onClick={() => setActivePage("remedies")}>🍯 Remedies</button>
            <button onClick={() => setActivePage("upload")}>📂 Upload Files</button>
            <button onClick={() => setDarkMode(!darkMode)}>
              {darkMode ? "☀️ Light" : "🌙 Dark"}
            </button>
          </nav>

          {/* 🔹 Page Content */}
          {activePage === "home" && (
            <div>
              <p>Welcome to the Home Page 🏡</p>
              <button type="button" onClick={resetForm}>
                Reset 🔄
              </button>
            </div>
          )}

          {activePage === "remedies" && (
            <div>
              <select value={skinType} onChange={(e) => setSkinType(e.target.value)}>
                <option value="">Select Skin Type 🌈</option>
                <option value="oily">Oily Skin 💧</option>
                <option value="dry">Dry Skin 🌵</option>
                <option value="sensitive">Sensitive Skin 😳</option>
                <option value="combination">Combination Skin ⚖️</option>
                <option value="normal">Normal Skin 😊</option>
              </select>
              <button type="button" onClick={suggestRemedy}>
                Suggest Home Remedy 🍯
              </button>
              {loading ? <p>⏳ Thinking...</p> : <div className="remedy">{remedy}</div>}
              {history.length > 0 && (
                <div className="history">
                  <h3>📜 Past Suggestions</h3>
                  <ul>
                    {history.map((item, index) => (
                      <li key={index}>{item}</li>
                    ))}
                  </ul>
                </div>
              )}
            </div>
          )}

          {activePage === "upload" && (
            <div>
              <input type="file" accept="image/*" onChange={handleImageChange} />
              {preview && (
                <img
                  src={preview}
                  alt="Preview"
                  style={{ maxWidth: "100%", marginTop: "10px", borderRadius: "10px" }}
                />
              )}
              <p>📷 Or capture directly (coming soon!)</p>
              <button type="button" onClick={() => alert("📸 Camera feature coming soon!")}>
                Take a Photo
              </button>
            </div>
          )}
        </div>
      )}
    </div>
  );
}

export default App;
