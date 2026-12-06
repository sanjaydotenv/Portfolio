import React, { useState, useRef, useEffect } from "react";
import { MessageCircle, X, Send, Bot, GripVertical } from "lucide-react";

const ChatBot = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [input, setInput] = useState("");

  // Draggable position
  const [position, setPosition] = useState({
    right: 24,
    bottom: 100,
  });

  const [messages, setMessages] = useState([
    {
      role: "assistant",
      content:
        "Hey! 👋 I'm Sanjay's AI assistant. Ask me about his skills, projects, or professional work.",
    },
  ]);

  const messageEndRef = useRef(null);
  const dragRef = useRef(null);
  const widgetRef = useRef(null);

  // Auto scroll messages
  useEffect(() => {
    messageEndRef.current?.scrollIntoView({
      behavior: "smooth",
    });
  }, [messages, isOpen]);

  // Handle drag movement
  useEffect(() => {
    const handlePointerMove = (e) => {
      if (!dragRef.current) return;

      const { startX, startY, startRight, startBottom } = dragRef.current;

      const deltaX = e.clientX - startX;
      const deltaY = e.clientY - startY;

      const widgetWidth = widgetRef.current?.offsetWidth || 68;
      const widgetHeight = widgetRef.current?.offsetHeight || 68;

      const maxRight = window.innerWidth - widgetWidth - 8;
      const maxBottom = window.innerHeight - widgetHeight - 8;

      const newRight = Math.min(Math.max(startRight - deltaX, 8), maxRight);

      const newBottom = Math.min(Math.max(startBottom - deltaY, 8), maxBottom);

      setPosition({
        right: newRight,
        bottom: newBottom,
      });

      if (Math.abs(deltaX) > 5 || Math.abs(deltaY) > 5) {
        dragRef.current.hasMoved = true;
      }
    };

    const handlePointerUp = () => {
      dragRef.current = null;
    };

    window.addEventListener("pointermove", handlePointerMove);
    window.addEventListener("pointerup", handlePointerUp);

    return () => {
      window.removeEventListener("pointermove", handlePointerMove);

      window.removeEventListener("pointerup", handlePointerUp);
    };
  }, []);

  // Start dragging
  const handleDragStart = (e) => {
    e.preventDefault();

    dragRef.current = {
      startX: e.clientX,
      startY: e.clientY,
      startRight: position.right,
      startBottom: position.bottom,
      hasMoved: false,
    };
  };

  // Send message
  const handleSendMessage = (e) => {
    e.preventDefault();

    if (!input.trim()) return;

    const userMessage = {
      role: "user",
      content: input.trim(),
    };

    setMessages((prev) => [...prev, userMessage]);

    setInput("");
  };

  return (
    <div
      ref={widgetRef}
      className="fixed z-[9999] font-sans"
      style={{
        right: `${position.right}px`,
        bottom: `${position.bottom}px`,
      }}
    >
      {/* Chat Window */}

      {isOpen && (
        <div className="absolute bottom-[82px] right-0 mb-2 flex h-[500px] w-[350px] max-w-[calc(100vw-32px)] flex-col overflow-hidden rounded-2xl border border-white/10 bg-[#121212] shadow-[0_20px_80px_rgba(0,0,0,0.7)] animate-in fade-in slide-in-from-bottom-5 duration-300">
          {/* Header */}

          <div className="flex items-center justify-between border-b border-white/10 bg-[#1a1a1a] px-4 py-4">
            <div className="flex items-center gap-3">
              <div className="relative flex h-10 w-10 items-center justify-center rounded-full bg-[#FC6C26]/15 text-[#FC6C26]">
                <Bot size={22} />

                <span className="absolute bottom-0 right-0 h-3 w-3 rounded-full border-2 border-[#1a1a1a] bg-green-500" />
              </div>

              <div>
                <h3 className="text-sm font-semibold text-white">
                  Ask Sanjay AI
                </h3>

                <p className="mt-0.5 text-xs text-gray-400">
                  Portfolio Assistant
                </p>
              </div>
            </div>

            <button
              onClick={() => setIsOpen(false)}
              className="flex h-8 w-8 items-center justify-center rounded-lg text-gray-400 transition hover:bg-white/10 hover:text-white"
              aria-label="Close chatbot"
            >
              <X size={18} />
            </button>
          </div>

          {/* Messages */}

          <div className="flex-1 space-y-4 overflow-y-auto px-4 py-5 scrollbar-thin scrollbar-thumb-white/10">
            {messages.map((message, index) => (
              <div
                key={index}
                className={`flex ${
                  message.role === "user" ? "justify-end" : "justify-start"
                }`}
              >
                {message.role === "assistant" && (
                  <div className="mr-2 mt-1 flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-[#FC6C26]/15 text-[#FC6C26]">
                    <Bot size={15} />
                  </div>
                )}

                <div
                  className={`max-w-[85%] rounded-2xl px-3.5 py-3 text-sm leading-relaxed ${
                    message.role === "user"
                      ? "rounded-br-md bg-[#FC6C26] text-white"
                      : "rounded-bl-md border border-white/10 bg-[#1a1a1a] text-gray-200"
                  }`}
                >
                  {message.content}
                </div>
              </div>
            ))}

            <div ref={messageEndRef} />
          </div>

          {/* Quick Questions */}

          {messages.length === 1 && (
            <div className="px-4 pb-3">
              <p className="mb-2 text-xs text-gray-500">Try asking</p>

              <div className="flex flex-wrap gap-2">
                {[
                  "What are your skills?",
                  "Show me your projects",
                  "How can I contact you?",
                ].map((question) => (
                  <button
                    key={question}
                    onClick={() => setInput(question)}
                    className="rounded-full border border-white/10 bg-white/[0.03] px-3 py-1.5 text-xs text-gray-300 transition hover:border-[#FC6C26]/40 hover:bg-[#FC6C26]/10 hover:text-[#FC6C26]"
                  >
                    {question}
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Input */}

          <form
            onSubmit={handleSendMessage}
            className="border-t border-white/10 bg-[#1a1a1a] p-3"
          >
            <div className="flex items-center gap-2 rounded-xl border border-white/10 bg-[#121212] px-3 py-2 transition focus-within:border-[#FC6C26]/50">
              <input
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="Ask me anything..."
                className="w-full bg-transparent text-sm text-white outline-none placeholder:text-gray-500"
              />

              <button
                type="submit"
                disabled={!input.trim()}
                className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[#FC6C26] text-white transition hover:bg-[#ff8547] disabled:cursor-not-allowed disabled:opacity-40"
                aria-label="Send message"
              >
                <Send size={15} />
              </button>
            </div>

            <p className="mt-2 text-center text-[10px] text-gray-600">
              Powered by AI · Sanjay's Portfolio
            </p>
          </form>
        </div>
      )}

      {/* Floating Chat Button */}

      <div className="relative flex items-center justify-end">
        {/* Drag Handle */}

        <button
          onPointerDown={handleDragStart}
          className="absolute -left-5 z-30 flex h-10 w-5 cursor-grab touch-none items-center justify-center rounded-l-lg border border-r-0 border-[#FC6C26]/30 bg-[#1a1a1a] text-gray-400 transition hover:bg-[#FC6C26]/10 hover:text-[#FC6C26] active:cursor-grabbing"
          aria-label="Drag chatbot"
          title="Drag to move"
        >
          <GripVertical size={16} />
        </button>

        {/* Main Circle */}

        <button
          onClick={() => {
            if (dragRef.current?.hasMoved) return;

            setIsOpen((prev) => !prev);
          }}
          aria-label="Open chatbot"
          className="group relative flex h-[68px] w-[68px] items-center justify-center"
        >
          {/* Animated Outer Rings */}

          {!isOpen && (
            <>
              <span className="absolute inset-0 rounded-full border border-[#FC6C26]/40 animate-ping opacity-30" />

              <span className="absolute -inset-2 rounded-full border border-[#FC6C26]/20 animate-[pulse_3s_ease-in-out_infinite]" />

              <span className="absolute -inset-4 rounded-full bg-[#FC6C26]/5 animate-[pulse_2.5s_ease-in-out_infinite]" />
            </>
          )}

          {/* Main Circle */}

          <span className="relative flex h-[60px] w-[60px] items-center justify-center rounded-full border border-[#ff9b65]/40 bg-gradient-to-br from-[#ff8547] via-[#FC6C26] to-[#c94b12] text-white shadow-[0_0_25px_rgba(252,108,38,0.45),inset_0_1px_3px_rgba(255,255,255,0.3)] transition-all duration-500 group-hover:scale-110 group-hover:shadow-[0_0_40px_rgba(252,108,38,0.7)]">
            {/* Inner Glow */}

            <span className="absolute inset-1 rounded-full bg-gradient-to-b from-white/15 to-transparent" />

            {/* Icon */}

            <span className="relative z-10 transition-transform duration-500 group-hover:rotate-12">
              {isOpen ? (
                <X size={26} strokeWidth={2} />
              ) : (
                <MessageCircle size={27} strokeWidth={2} />
              )}
            </span>

            {/* Online Indicator */}

            {!isOpen && (
              <span className="absolute right-0 top-0 z-20 flex h-5 w-5 items-center justify-center rounded-full border-[3px] border-[#121212] bg-green-500">
                <span className="h-1.5 w-1.5 rounded-full bg-white" />
              </span>
            )}
          </span>
        </button>
      </div>
    </div>
  );
};

export default ChatBot;
