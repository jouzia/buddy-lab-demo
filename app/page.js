"use client";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

const MOOD_CONFIG = {
  idle:  { color: "#6b7280", glow: "0 0 15px #6b7280", spin: false },
  grind: { color: "#7c3aed", glow: "0 0 25px #7c3aed", spin: true  },
  panic: { color: "#ef4444", glow: "0 0 20px #ef4444", spin: false },
  slay:  { color: "#22c55e", glow: "0 0 25px #22c55e", spin: false },
  god:   { color: "#c084fc", glow: "0 0 35px #c084fc", spin: true  }
};

export default function Home() {
  const [message, setMessage] = useState("");
  const [response, setResponse] = useState(null);
  const [loading, setLoading] = useState(false);

  async function sendMessage() {
    if (!message) return;
    setLoading(true);
    try {
      const res = await fetch("/api/buddy", {
        method: "POST",
        body: JSON.stringify({ message }),
      });
      const data = await res.json();
      setResponse(data);
      setMessage("");
    } catch (err) {
      console.error("API Error: Make sure /api/buddy/route.js is correct!");
    } finally {
      setLoading(false);
    }
  }

  const currentMood = response?.mood || "idle";
  const config = MOOD_CONFIG[currentMood];

  return (
    <main style={{ background: "#09090f", color: "#fff", minHeight: "100vh", padding: "2rem", fontFamily: "sans-serif", textAlign: "center" }}>
      <h1 style={{ color: "#7c3aed", marginBottom: "2rem" }}>Buddy AI Lab Demo 🚀</h1>
      
      <div style={{ marginBottom: "30px" }}>
        <input 
          value={message} 
          onChange={e => setMessage(e.target.value)}
          onKeyDown={e => e.key === "Enter" && sendMessage()}
          placeholder="How are you feeling?"
          style={{ 
            padding: "12px", borderRadius: "8px", border: "1px solid #7c3aed", 
            background: "#111", color: "#fff", width: "250px" 
          }}
        />
        <button 
          onClick={sendMessage} 
          style={{ 
            marginLeft: "10px", padding: "12px 24px", borderRadius: "8px", 
            background: "#7c3aed", border: "none", color: "#fff", 
            cursor: "pointer", fontWeight: "bold" 
          }}
        >
          {loading ? "..." : "Send"}
        </button>
      </div>
       
      {response && (
        <div style={{ marginTop: "3rem" }}>
          <AnimatePresence mode="wait">
            <motion.div
              key={currentMood}
              animate={{ scale: 1.2, rotate: config.spin ? [0, 360] : 0 }}
              transition={{ rotate: config.spin ? { repeat: Infinity, duration: 2, ease: "linear" } : { type: "spring" } }}
              style={{
                fontSize: "5rem", width: "140px", height: "140px", borderRadius: "50%",
                background: config.color, boxShadow: config.glow, margin: "0 auto",
                display: "flex", alignItems: "center", justifyContent: "center"
              }}
            >
              {response.mascot_visual}
            </motion.div>
          </AnimatePresence>

          {/* Moved Suggested Actions here so they don't spin! */}
          {response.suggested_actions && (
            <div style={{ marginTop: '2.5rem', display: 'flex', gap: '10px', justifyContent: 'center' }}>
              {response.suggested_actions.map(action => (
                <span key={action} style={{ background: '#1a1a2e', border: `1px solid ${config.color}`, padding: '6px 16px', borderRadius: '20px', fontSize: '0.85rem' }}>
                  #{action}
                </span>
              ))}
            </div>
          )}

          <h2 style={{ marginTop: "1.5rem", fontSize: "2rem" }}>{response.message}</h2>
          <p style={{ opacity: 0.8 }}>Mood: <span style={{ color: config.color, fontWeight: "bold" }}>{currentMood.toUpperCase()}</span></p>
        </div>
      )}
    </main>
  );
}