import React, { useState, useRef, useEffect } from "react";

import { MessageCircle, X, Send, Bot, GripVertical } from "lucide-react";

import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";

const API_URL = "https://portfolio-4to0.onrender.com/api/chat";

const ChatBot = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [input, setInput] = useState("");
  const [isLoading, setIsLoading] = useState(false);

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
  const messagesContainerRef = useRef(null);

  const dragRef = useRef(null);
  const widgetRef = useRef(null);

  // Prevent accidental chatbot opening after dragging
  const didDragRef = useRef(false);

  // Auto scroll messages
  useEffect(() => {
    const container = messagesContainerRef.current;

    if (!container) return;

    container.scrollTo({
      top: container.scrollHeight,
      behavior: "smooth",
    });
  }, [messages, isLoading, isOpen]);

  // Drag functionality
  useEffect(() => {
    const handlePointerMove = (e) => {
      if (!dragRef.current) return;

      const { startX, startY, startRight, startBottom } = dragRef.current;

      const deltaX = e.clientX - startX;
      const deltaY = e.clientY - startY;

      const widgetWidth = widgetRef.current?.offsetWidth || 68;
      const widgetHeight = widgetRef.current?.offsetHeight || 68;

      const maxRight = Math.max(8, window.innerWidth - widgetWidth - 8);

      const maxBottom = Math.max(8, window.innerHeight - widgetHeight - 8);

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
      if (!dragRef.current) return;

      if (dragRef.current.hasMoved) {
        didDragRef.current = true;

        // Reset after the click event has been processed
        setTimeout(() => {
          didDragRef.current = false;
        }, 100);
      }

      dragRef.current = null;
    };

    window.addEventListener("pointermove", handlePointerMove);
    window.addEventListener("pointerup", handlePointerUp);
    window.addEventListener("pointercancel", handlePointerUp);

    return () => {
      window.removeEventListener("pointermove", handlePointerMove);

      window.removeEventListener("pointerup", handlePointerUp);

      window.removeEventListener("pointercancel", handlePointerUp);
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

  // Send message to API
  const sendMessage = async (messageText) => {
    const trimmedMessage = messageText.trim();

    if (!trimmedMessage || isLoading) return;

    const userMessage = {
      role: "user",
      content: trimmedMessage,
    };

    // Preserve previous conversation messages
    const previousMessages = [...messages];

    setMessages((prev) => [...prev, userMessage]);

    setInput("");
    setIsLoading(true);

    try {
      const response = await fetch(API_URL, {
        method: "POST",

        headers: {
          "Content-Type": "application/json",
        },

        body: JSON.stringify({
          content: trimmedMessage,

          history: previousMessages.map((message) => ({
            role: message.role,
            content: message.content,
          })),
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || `API Error: ${response.status}`);
      }

      const aiMessage = {
        role: "assistant",
        content:
          typeof data.message === "string"
            ? data.message
            : "Sorry, I couldn't generate a response.",
      };

      setMessages((prev) => [...prev, aiMessage]);
    } catch (error) {
      console.error("Chatbot API error:", error);

      setMessages((prev) => [
        ...prev,
        {
          role: "assistant",
          content:
            "Sorry, I'm unable to connect right now. Please try again later.",
        },
      ]);
    } finally {
      setIsLoading(false);
    }
  };

  // Form submit
  const handleSendMessage = (e) => {
    e.preventDefault();

    sendMessage(input);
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
        <div
          className="
            absolute
            bottom-[82px]
            right-0
            mb-2
            flex
            h-[500px]
            w-[350px]
            max-w-[calc(100vw-32px)]
            flex-col
            overflow-hidden
            rounded-2xl
            border
            border-white/10
            bg-[#121212]
            shadow-[0_20px_80px_rgba(0,0,0,0.7)]
          "
        >
          {/* Header */}
          <div className="flex shrink-0 items-center justify-between border-b border-white/10 bg-[#1a1a1a] px-4 py-4">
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

          {/* Messages Container */}
          <div
            ref={messagesContainerRef}
            className="
              flex-1
              min-h-0
              space-y-4
              overflow-y-auto
              overflow-x-hidden
              overscroll-contain
              px-4
              py-5
              scroll-smooth
            "
            style={{
              scrollbarWidth: "thin",
              scrollbarColor: "#FC6C26 #1a1a1a",
            }}
          >
            {messages.map((message, index) => (
              <div
                key={index}
                className={`flex min-w-0 ${
                  message.role === "user" ? "justify-end" : "justify-start"
                }`}
              >
                {/* AI Avatar */}
                {message.role === "assistant" && (
                  <div className="mr-2 mt-1 flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-[#FC6C26]/15 text-[#FC6C26]">
                    <Bot size={15} />
                  </div>
                )}

                {/* Message Bubble */}
                <div
                  className={`
                    min-w-0
                    max-w-[85%]
                    rounded-2xl
                    px-3.5
                    py-3
                    text-sm
                    leading-relaxed
                    ${
                      message.role === "user"
                        ? "rounded-br-md bg-[#FC6C26] text-white"
                        : "rounded-bl-md border border-white/10 bg-[#1a1a1a] text-gray-200"
                    }
                  `}
                >
                  {/* User Message */}
                  {message.role === "user" ? (
                    <div className="whitespace-pre-wrap break-words">
                      {message.content}
                    </div>
                  ) : (
                    /* AI Markdown Message */
                    <div className="chat-markdown min-w-0 break-words">
                      <ReactMarkdown
                        remarkPlugins={[remarkGfm]}
                        components={{
                          h1: ({ children }) => (
                            <h1 className="mb-2 mt-3 text-xl font-bold leading-snug text-white first:mt-0">
                              {children}
                            </h1>
                          ),

                          h2: ({ children }) => (
                            <h2 className="mb-2 mt-3 text-lg font-bold leading-snug text-white first:mt-0">
                              {children}
                            </h2>
                          ),

                          h3: ({ children }) => (
                            <h3 className="mb-1.5 mt-3 text-base font-semibold leading-snug text-white first:mt-0">
                              {children}
                            </h3>
                          ),

                          p: ({ children }) => (
                            <p className="mb-2 last:mb-0">{children}</p>
                          ),

                          ul: ({ children }) => (
                            <ul className="mb-2 list-disc space-y-1 pl-5 last:mb-0">
                              {children}
                            </ul>
                          ),

                          ol: ({ children }) => (
                            <ol className="mb-2 list-decimal space-y-1 pl-5 last:mb-0">
                              {children}
                            </ol>
                          ),

                          li: ({ children }) => (
                            <li className="pl-0.5">{children}</li>
                          ),

                          a: ({ href, children }) => (
                            <a
                              href={href}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="cursor-pointer break-all text-[#FC6C26] underline underline-offset-2 transition hover:text-[#ff8547]"
                            >
                              {children}
                            </a>
                          ),

                          strong: ({ children }) => (
                            <strong className="font-semibold text-white">
                              {children}
                            </strong>
                          ),

                          blockquote: ({ children }) => (
                            <blockquote className="my-2 border-l-2 border-[#FC6C26] pl-3 text-gray-400">
                              {children}
                            </blockquote>
                          ),

                          code: ({ children }) => (
                            <code className="rounded bg-black/40 px-1.5 py-0.5 text-xs text-[#ff9b65]">
                              {children}
                            </code>
                          ),

                          hr: () => <hr className="my-3 border-white/10" />,
                        }}
                      >
                        {message.content}
                      </ReactMarkdown>
                    </div>
                  )}
                </div>
              </div>
            ))}

            {/* Loading Indicator */}
            {isLoading && (
              <div className="flex justify-start">
                <div className="mr-2 mt-1 flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-[#FC6C26]/15 text-[#FC6C26]">
                  <Bot size={15} />
                </div>

                <div className="flex items-center gap-1 rounded-2xl rounded-bl-md border border-white/10 bg-[#1a1a1a] px-4 py-3">
                  <span className="h-1.5 w-1.5 animate-bounce rounded-full bg-[#FC6C26]" />

                  <span className="h-1.5 w-1.5 animate-bounce rounded-full bg-[#FC6C26] [animation-delay:150ms]" />

                  <span className="h-1.5 w-1.5 animate-bounce rounded-full bg-[#FC6C26] [animation-delay:300ms]" />
                </div>
              </div>
            )}

            {/* Scroll End */}
            <div ref={messageEndRef} />
          </div>

          {/* Quick Questions */}
          {messages.length === 1 && (
            <div className="shrink-0 px-4 pb-3">
              <p className="mb-2 text-xs text-gray-500">Try asking</p>

              <div className="flex flex-wrap gap-2">
                {[
                  "What are your skills?",
                  "Show me your projects",
                  "How can I contact you?",
                ].map((question) => (
                  <button
                    key={question}
                    disabled={isLoading}
                    onClick={() => sendMessage(question)}
                    className="rounded-full border border-white/10 bg-white/[0.03] px-3 py-1.5 text-xs text-gray-300 transition hover:border-[#FC6C26]/40 hover:bg-[#FC6C26]/10 hover:text-[#FC6C26] disabled:opacity-50"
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
            className="shrink-0 border-t border-white/10 bg-[#1a1a1a] p-3"
          >
            <div className="flex items-center gap-2 rounded-xl border border-white/10 bg-[#121212] px-3 py-2 transition focus-within:border-[#FC6C26]/50">
              <input
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="Ask me anything..."
                disabled={isLoading}
                className="w-full min-w-0 bg-transparent text-sm text-white outline-none placeholder:text-gray-500 disabled:opacity-50"
              />

              <button
                type="submit"
                disabled={!input.trim() || isLoading}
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

      {/* Floating Button */}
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
            if (didDragRef.current) return;

            setIsOpen((prev) => !prev);
          }}
          aria-label="Open chatbot"
          className="group relative flex h-[68px] w-[68px] items-center justify-center"
        >
          {!isOpen && (
            <>
              <span className="absolute inset-0 animate-ping rounded-full border border-[#FC6C26]/40 opacity-30" />

              <span className="absolute -inset-2 animate-[pulse_3s_ease-in-out_infinite] rounded-full border border-[#FC6C26]/20" />

              <span className="absolute -inset-4 animate-[pulse_2.5s_ease-in-out_infinite] rounded-full bg-[#FC6C26]/5" />
            </>
          )}

          <span className="relative flex h-[60px] w-[60px] items-center justify-center rounded-full border border-[#ff9b65]/40 bg-gradient-to-br from-[#ff8547] via-[#FC6C26] to-[#c94b12] text-white shadow-[0_0_25px_rgba(252,108,38,0.45),inset_0_1px_3px_rgba(255,255,255,0.3)] transition-all duration-500 group-hover:scale-110 group-hover:shadow-[0_0_40px_rgba(252,108,38,0.7)]">
            <span className="absolute inset-1 rounded-full bg-gradient-to-b from-white/15 to-transparent" />

            <span className="relative z-10 transition-transform duration-500 group-hover:rotate-12">
              {isOpen ? (
                <X size={26} strokeWidth={2} />
              ) : (
                <MessageCircle size={27} strokeWidth={2} />
              )}
            </span>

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
