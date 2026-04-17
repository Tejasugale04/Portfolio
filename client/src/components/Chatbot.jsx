import { useState, useRef, useEffect } from "react";
import { BsChatDotsFill } from "react-icons/bs";
import { HiX } from "react-icons/hi";
import axios from "axios";

export default function Chatbot() {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState([
    { from: "bot", text: "Hi! Ask me anything about Tejas Ugale." },
  ]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const chatEndRef = useRef(null);

  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  const sendMessage = async (e) => {
    e.preventDefault();
    if (!input.trim()) return;

    const userMsg = { from: "user", text: input.trim() };
    setMessages((prev) => [...prev, userMsg]);
    setInput("");
    setLoading(true);

    try {
      const res = await axios.post(
        `${import.meta.env.VITE_API_URL || ""}/api/chatbot`,
        { message: userMsg.text }
      );
      setMessages((prev) => [...prev, { from: "bot", text: res.data.reply }]);
    } catch {
      setMessages((prev) => [
        ...prev,
        { from: "bot", text: "Sorry, something went wrong. Try again." },
      ]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="fixed bottom-6 right-6 z-50 bg-white hover:bg-white/90 text-ink p-4 shadow-[0_0_24px_rgba(255,255,255,0.15)] transition-all"
        aria-label="Chat"
      >
        {isOpen ? <HiX size={22} /> : <BsChatDotsFill size={22} />}
      </button>

      {isOpen && (
        <div className="fixed bottom-24 right-6 z-50 w-80 sm:w-96 bg-ink border border-white/15 shadow-2xl flex flex-col overflow-hidden">
          <div className="bg-white/5 border-b border-white/10 px-5 py-4">
            <h3 className="text-white text-xs font-semibold uppercase tracking-[0.25em]">
              Chat with Tejas Ugale
            </h3>
            <p className="text-white/50 text-xs mt-1">Ask me anything</p>
          </div>

          <div className="flex-1 max-h-80 overflow-y-auto p-4 space-y-3 bg-ink">
            {messages.map((msg, i) => (
              <div
                key={i}
                className={`flex ${msg.from === "user" ? "justify-end" : "justify-start"}`}
              >
                <div
                  className={`max-w-[78%] px-4 py-2 text-sm ${
                    msg.from === "user"
                      ? "bg-white text-ink"
                      : "bg-white/5 text-white/80 border border-white/10"
                  }`}
                >
                  {msg.text}
                </div>
              </div>
            ))}
            {loading && (
              <div className="flex justify-start">
                <div className="bg-white/5 text-white/50 px-4 py-2 text-sm border border-white/10">
                  Typing...
                </div>
              </div>
            )}
            <div ref={chatEndRef} />
          </div>

          <form
            onSubmit={sendMessage}
            className="border-t border-white/10 p-3 flex gap-2 bg-ink"
          >
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Type a message..."
              className="flex-1 bg-white/5 border border-white/10 text-sm text-white px-4 py-2 outline-none focus:border-white placeholder-white/40"
            />
            <button
              type="submit"
              disabled={loading}
              className="bg-white hover:bg-white/90 text-ink text-xs font-semibold uppercase tracking-wider px-4 py-2 transition-colors disabled:opacity-50"
            >
              Send
            </button>
          </form>
        </div>
      )}
    </>
  );
}
