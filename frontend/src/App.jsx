function App() {
  return (
    <div className="app">
      <div className="sidebar">
        <h2>JarvisX</h2>

        <button>🏠 Dashboard</button>
        <button>💬 Chat</button>
        <button>🎤 Voice</button>
        <button>🤖 AI Models</button>
        <button>📂 Files</button>
        <button>⚙️ Settings</button>
      </div>

      <div className="main">
        <div className="topbar">
          <div className="logo">JARVIS X</div>

          <div className="status">🟢 Online</div>
        </div>
        <div className="center">
          <div className="ai-core">
            <div className="orb"></div>
            <h2>JARVIS X</h2>
            <p>Listening...</p>
          </div>
        </div>
        <div className="voice-bar">
          <input type="text" placeholder="Ask Jarvis anything..." />

          <button>🎤</button>

          <button>➤</button>
        </div>{" "}
      </div>

      <div className="chat-panel">
        <h3>AI Chat</h3>

        <div className="messages">
          <div className="bot">Hello 👋</div>

          <div className="user">Hi Jarvis</div>
        </div>
      </div>
    </div>
  );
}

export default App;
