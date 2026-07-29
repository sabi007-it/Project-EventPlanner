import { useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import API from "../Services/api";
import "./ChatBot.css";

function ChatBot() {
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState("");
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [sending, setSending] = useState(false);

  const navigate = useNavigate();

  // AUTH CHECK
  useEffect(() => {
    API.get("/dashboard", { withCredentials: true })
      .then((res) => {
        setUser(res.data.user);
      })
      .catch((err) => {
        if (err.response?.status === 401) {
          navigate("/");
        }
      })
      .finally(() => setLoading(false));
  }, [navigate]);

  // Load existing conversation from backend
  useEffect(() => {
    const loadConversation = async () => {
      if (!user) return;

      try {
        const res = await API.get("/chatbot/conversation", { withCredentials: true });
        if (res.data.success && res.data.messages?.length > 0) {
          setMessages(res.data.messages);
        }
      } catch (err) {
        console.warn("Could not load previous conversation", err);
        // Fallback: Set initial messages only if nothing is loaded
        setMessages([
          {
            type: "bot",
            text: `Assalam-o-Alaikum, ${user.username}! 👋 I'm the Event Planning Assistant. I help you find the best venues in Quetta. Note: Here in Quetta, the venue per-head cost includes catering service as well (the venue provider prepares and provides the food).`,
          },
          {
            type: "bot",
            text: "How many guests will attend your event?",
          },
        ]);
      }
    };

    loadConversation();
  }, [user]);

  const sendMessage = async () => {
    if (!input.trim() || sending) return;

    const userMsg = { text: input, type: "user" };
    setMessages((prev) => [...prev, userMsg]);
    const currentInput = input;
    setInput("");
    setSending(true);

    try {
      const res = await API.post(
        "/chatbot/message",
        { 
          message: currentInput,
          // Send current messages as history (without the just-added user message)
          history: messages 
        },
        { withCredentials: true }
      );

      if (res.data.success) {
        setMessages((prev) => [
          ...prev,
          { text: res.data.reply, type: "bot" },
        ]);
      }
    } catch (err) {
      console.error("Chatbot request failed:", err);
      setMessages((prev) => [
        ...prev,
        {
          text: "Sorry, I couldn't reach the assistant right now. Please try again.",
          type: "bot",
        },
      ]);
    } finally {
      setSending(false);
    }
  };

  const handleLogout = async () => {
    try {
      await API.post("/logout", {}, { withCredentials: true });
      navigate("/");
    } catch (err) {
      console.error("Logout failed:", err);
      navigate("/");
    }
  };

  if (loading) return <div className="loading">Loading...</div>;
  if (!user) return <div className="loading">Unauthorized</div>;

  return (
    <div className="chat-page">
      {/* NAVBAR */}
      <nav className="chat-navbar">
        <p>Hi, {user?.username}</p>

        <ul>
          <li><Link to="/dashboard">Home</Link></li>
          <li><Link to="/dashboard#services">Venues</Link></li>
          <li><Link to="/dashboard#whyus">Why Us</Link></li>
          <li><Link to="/dashboard#testimonials">Ratings & Reviews</Link></li>
          <li><Link to="/dashboard#about">About</Link></li>
        </ul>

        <button className="logout-btn" onClick={handleLogout}>Logout</button>
      </nav>

      {/* CHAT BOX */}
      <div className="chat-container">
        <div className="chat-header">
          <h2>Event Planning Assistant</h2>
          <p>Venues & catering, matched to your budget</p>
        </div>

        <div className="chat-history">
          {messages.map((msg, i) => (
            <div key={i} className={`msg ${msg.type}`}>
              {msg.text}
            </div>
          ))}
          {sending && (
            <div className="msg bot typing-indicator">
              <span></span><span></span><span></span>
            </div>
          )}
        </div>

        <div className="chat-input-area">
          <input
            value={input}
            placeholder="Type your message..."
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && sendMessage()}
            disabled={sending}
          />

          <button onClick={sendMessage} disabled={sending}>
            {sending ? "…" : "Send"}
          </button>
        </div>
      </div>
    </div>
  );
}

export default ChatBot;