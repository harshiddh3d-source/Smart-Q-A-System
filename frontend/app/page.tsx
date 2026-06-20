"use client";
import ReactMarkdown from "react-markdown";
import Link from "next/link";
import {
  useState,
  useEffect,
  useRef,
} from "react";

type Message = {
  role: string;
  content: string;
  time: string;
};

type ChatSession = {
  id: number;
  title: string;
  messages: Message[];
};

export default function Home() {
  const [question, setQuestion] =
    useState("");

  const [language, setLanguage] =
    useState("English");

  const [loading, setLoading] =
    useState(false);

  const [messages, setMessages] =
    useState<Message[]>([]);

  const [chatSessions,
    setChatSessions] =
    useState<ChatSession[]>([]);

  const [currentChatId,
    setCurrentChatId] =
    useState<number | null>(null);
  const [menuOpen,
    setMenuOpen] =
    useState<number | null>(null);

  const [pinnedChats,
    setPinnedChats] =
    useState<number[]>([]);

  const chatEndRef =
    useRef<HTMLDivElement>(null);

  useEffect(() => {
    const savedChats =
      localStorage.getItem(
        "smartqa_chats"
      );

    if (savedChats) {

      const chats =
  JSON.parse(savedChats);

      setChatSessions(
        chats
      );

      if (chats.length > 0) {

        setMessages(
          chats[0].messages
       );

        setCurrentChatId(
          chats[0].id
        );
      
      }
    }
  }, []);

  useEffect(() => {
    localStorage.setItem(
      "smartqa_chats",
      JSON.stringify(chatSessions)
    );
  }, [chatSessions]);

  useEffect(() => {
    chatEndRef.current?.scrollIntoView({
      behavior: "smooth",
    });
  }, [messages]);

  useEffect(() => {

    const closeMenu = () => {
      setMenuOpen(null);
    };

    window.addEventListener(
      "click",
      closeMenu
    );

    return () =>
      window.removeEventListener(
        "click",
        closeMenu
      );

  }, []);

  const saveCurrentChat = (
    updatedMessages: Message[]
  ) => {

    if (
      updatedMessages.length === 0
    )
      return;

    const firstQuestion =
      updatedMessages.find(
        (msg) =>
          msg.role === "user"
      );

    const title =
      firstQuestion?.content ||
      "New Chat";

    if (currentChatId) {

      setChatSessions((prev) =>
        prev.map((chat) =>
          chat.id === currentChatId
            ? {
                ...chat,
                messages:
                  updatedMessages,
              }
            : chat
        )
      );

    } else {

      const newChat = {
        id: Date.now(),
        title,
        messages:
          updatedMessages,
      };

      setCurrentChatId(
        newChat.id
      );

      setChatSessions(
        (prev) => [
          newChat,
          ...prev,
        ]
      );
    }
  };

  const askQuestion =
    async () => {

      if (!question.trim())
        return;

      const userQuestion =
        question;

      const userMessage = {
        role: "user",
        content:
          userQuestion,
        time:
          new Date().toLocaleTimeString(),
      };

      const updatedMessages = [
        ...messages,
        userMessage,
      ];

      setMessages(
        updatedMessages
      );

      setQuestion("");
      setLoading(true);

      try {

        const response =
          await fetch(
            "http://localhost:5000/api/chat/ask",
            {
              method: "POST",
              headers: {
                "Content-Type":
                  "application/json",
              },
              body: JSON.stringify({
                question:
                  userQuestion,
                language,
              }),
            }
          );

        const data =
          await response.json();

        const aiMessage = {
          role: "assistant",
          content:
            data.answer,
          time:
            new Date().toLocaleTimeString(),
        };

        const finalMessages =
          [
            ...updatedMessages,
            aiMessage,
          ];

        setMessages(
          finalMessages
        );

        saveCurrentChat(
          finalMessages
        );

      } catch (error) {

        console.error(error);

        const errorMessage = {
          role: "assistant",
          content:
            "Error getting answer.",
          time:
            new Date().toLocaleTimeString(),
        };

        const finalMessages =
          [
            ...updatedMessages,
            errorMessage,
          ];

        setMessages(
          finalMessages
        );

        saveCurrentChat(
          finalMessages
        );
      }

      setLoading(false);
    };

  const startListening =
    () => {

      const SpeechRecognition =
        (window as any)
          .SpeechRecognition ||
        (window as any)
          .webkitSpeechRecognition;

      if (
        !SpeechRecognition
      ) {
        alert(
          "Speech Recognition not supported"
        );
        return;
      }

      const recognition =
        new SpeechRecognition();

      recognition.lang =
        language ===
        "Hindi"
          ? "hi-IN"
          : "en-US";

      recognition.onresult =
        (event: any) => {

          setQuestion(
            event.results[0][0]
              .transcript
          );

        };

      recognition.start();
    };

  const speakText = (
    text: string
  ) => {

    const speech =
      new SpeechSynthesisUtterance(
        text
      );

    speech.lang =
      language ===
      "Hindi"
        ? "hi-IN"
        : "en-US";

    window.speechSynthesis.speak(
      speech
    );
  };

  const submitFeedback =
    async (
      question: string,
      answer: string,
      feedbackType: string
    ) => {

      try {

        await fetch(
          "http://localhost:5000/api/feedback/add",
          {
            method: "POST",
            headers: {
              "Content-Type":
                "application/json",
            },
            body: JSON.stringify({
              question,
              answer,
              feedback:
                feedbackType,
            }),
          }
        );

      } catch (error) {
        console.error(error);
      }
    };

  const loadChat =
    (chat: ChatSession) => {

      setMessages(
        chat.messages
      );

      setCurrentChatId(
        chat.id
      );
    };

  const deleteChat = (
    chatId: number
  ) => {

    const updatedChats =
      chatSessions.filter(
        (chat) =>
          chat.id !== chatId
      );

    setChatSessions(
      updatedChats
    );

    if (
      currentChatId ===
      chatId
    ) {
      setMessages([]);
      setCurrentChatId(
        null
      );
    }
  };

  const renameChat = (
    chatId: number
  ) => {

    const newName =
      prompt(
        "Enter new chat name"
      );

    if (!newName) return;

    setChatSessions(
      chatSessions.map(
        (chat) =>
          chat.id === chatId
            ? {
                ...chat,
                title:
                  newName,
              }
            : chat
      )
    );
  };

  const pinChat = (
    chatId: number
  ) => {

    if (
      pinnedChats.includes(
        chatId
      )
    ) {
      setPinnedChats(
        pinnedChats.filter(
          (id) =>
            id !== chatId
        )
      );
    } else {
      setPinnedChats([
        chatId,
        ...pinnedChats,
      ]);
    }
  };  

  const shareChat = async (
  chat: ChatSession
) => {

  const text =
    chat.messages
      .map(
        (msg) =>
          `${msg.role.toUpperCase()}:\n${msg.content}`
      )
      .join("\n\n");

  await navigator.clipboard.writeText(
    text
  );

  alert(
    "Chat copied to clipboard!"
  );

};

  const newChat = () => {

    setMessages([]);
    setQuestion("");
    setCurrentChatId(
      null
    );
  };

  return (
    <main className="h-screen bg-black text-white flex">
            {/* Sidebar */}
      <div className="w-72 bg-gray-950 border-r border-gray-800 flex flex-col">

        <div className="p-4 border-b border-gray-800 space-y-3">

          <button
            onClick={newChat}
            className="w-full bg-blue-600 p-3 rounded-lg"
          >
            + New Chat
          </button>

          <button
            onClick={() => {
              localStorage.removeItem(
                "smartqa_chats"
              );
              setChatSessions([]);
              setMessages([]);
              setCurrentChatId(null);
            }}
            className="w-full bg-red-600 p-3 rounded-lg"
          >
            🗑 Clear History
          </button>

          <Link
            href="/admin/dashboard"
            className="block w-full bg-gray-700 p-3 rounded-lg text-center hover:bg-gray-600"
          >
            📊 Dashboard
          </Link>

          <Link
           href="/admin/knowledge"
            className="block w-full bg-gray-700 p-3 rounded-lg text-center hover:bg-gray-600"
          >
            📚 Add Knowledge
          </Link>

          <Link
            href="/admin"
            className="block w-full bg-gray-700 p-3 rounded-lg text-center hover:bg-gray-600"
          >
            🗂 Knowledge Manager
          </Link>
        </div>

        <div className="flex-1 overflow-y-auto p-4">

          <h2 className="text-gray-400 text-sm mb-4">
            Saved Chats
          </h2>

          <div className="space-y-2">

            {[
              ...chatSessions.filter(
                (chat) =>
                  pinnedChats.includes(chat.id)
              ),
              ...chatSessions.filter(
                (chat) =>
                  !pinnedChats.includes(chat.id)
              ),
            ].map(
              (chat) => (

                <div
                  key={chat.id}
                  className="relative"
                >

                  <div
                    className="bg-gray-900 p-3 rounded-lg flex justify-between items-center hover:bg-gray-800"
                  >

                    <div
                      onClick={() =>
                        loadChat(chat)
                      }
                      className="cursor-pointer flex-1"
                    >
                      {pinnedChats.includes(
                        chat.id
                      ) && "📌 "}

                      {chat.title.length >
                      25
                        ? chat.title.substring(
                            0,
                            25
                          ) + "..."
                        : chat.title}
                    </div>

                    <button
                      onClick={(e) => {

                        e.stopPropagation();

                        setMenuOpen(
                          menuOpen ===
                            chat.id
                            ? null
                            : chat.id
                        );

                      }}
                      className="px-2 text-gray-400"
                    >
                      ⋮
                   </button>

                  </div>

                  {menuOpen ===
                    chat.id && (

                    <div
                      onClick={(e) =>
                        e.stopPropagation()
                      }
                      className="absolute right-0 mt-1 w-44 bg-gray-800 rounded-lg shadow-lg z-50 overflow-hidden"
                    >

                      <button
                        onClick={() =>
                          renameChat(
                            chat.id
                          )
                        }
                        className="w-full text-left px-4 py-2 hover:bg-gray-700"
                      >
                        ✏ Rename
                      </button>

                      <button
                        onClick={() =>
                          pinChat(
                            chat.id
                          )
                        }
                        className="w-full text-left px-4 py-2 hover:bg-gray-700"
                      >
                        📌 Pin Chat
                      </button>

                      <button
                        onClick={() =>
                          shareChat(chat)
                        }
                        className="w-full text-left px-4 py-2 hover:bg-gray-700"
                      >
                        📤 Share
                      </button>

                      <button
                        onClick={() =>
                          deleteChat(
                            chat.id
                          )
                        }
                        className="w-full text-left px-4 py-2 bg-red-600 hover:bg-red-700"
                      >
                        🗑 Delete
                      </button>

                    </div>

                  )}

                </div>

              )
            )}

          </div>

        </div>

      </div>

      {/* Main Area */}
      <div className="flex-1 flex flex-col">

        {/* Header */}
        <div className="border-b border-gray-800 p-4 flex justify-between items-center">

          <h1 className="text-2xl font-bold">
            Smart Q&A Assistant
          </h1>

          <select
            value={language}
            onChange={(e) =>
              setLanguage(
                e.target.value
              )
            }
            className="bg-gray-900 border border-gray-700 p-2 rounded"
          >
            <option>
              English
            </option>
            <option>
              Hindi
            </option>
          </select>

        </div>

        {/* Chat Area */}
        <div className="flex-1 overflow-y-auto p-6">

          {messages.length === 0 ? (

            <div className="h-full flex flex-col items-center justify-center">

              <h2 className="text-5xl font-bold mb-4">
                Hello Harshiddh 👋
              </h2>

              <p className="text-gray-400 mb-8">
                Ask anything from your
                knowledge base.
              </p>

              <div className="grid grid-cols-2 gap-4 max-w-3xl">

                <button
                  onClick={() =>
                    setQuestion(
                      "What is AI?"
                    )
                  }
                  className="bg-gray-900 p-4 rounded-xl hover:bg-gray-800"
                >
                  🤖 What is AI?
                </button>

                <button
                  onClick={() =>
                    setQuestion(
                      "What is Machine Learning?"
                    )
                  }
                  className="bg-gray-900 p-4 rounded-xl hover:bg-gray-800"
                >
                  📚 Machine Learning
                </button>

                <button
                  onClick={() =>
                    setQuestion(
                      "What is Cloud Computing?"
                    )
                  }
                  className="bg-gray-900 p-4 rounded-xl hover:bg-gray-800"
                >
                  ☁️ Cloud Computing
                </button>

                <button
                  onClick={() =>
                    setQuestion(
                      "What is RAG?"
                    )
                  }
                  className="bg-gray-900 p-4 rounded-xl hover:bg-gray-800"
                >
                  ⚡ What is RAG?
                </button>

              </div>

            </div>

          ) : (

            <div className="space-y-4">

              {messages.map(
                (msg, index) => (

                  <div
                    key={index}
                    className={`flex ${
                      msg.role === "user"
                        ? "justify-end"
                        : "justify-start"
                    }`}
                  >

                    <div
                      className={`max-w-[70%] p-4 rounded-2xl ${
                        msg.role === "user"
                          ? "bg-blue-600"
                          : "bg-gray-800"
                      }`}
                    >

                      <div className="font-bold mb-2">
                        {msg.role === "user"
                          ? "You"
                          : "AI"}
                      </div>

                      <div className="prose prose-invert max-w-none">
                          <ReactMarkdown>
                            {msg.content}
                          </ReactMarkdown>
                        </div>

                      <div className="text-xs opacity-60 mt-2">
                        {msg.time}
                      </div>

                      {msg.role ===
                        "assistant" && (

                        <div className="flex gap-2 mt-4">

                          <button
                            onClick={() =>
                              speakText(
                                msg.content
                              )
                            }
                            className="bg-purple-600 px-3 py-1 rounded text-sm"
                          >
                            🔊 Listen
                          </button>

                          <button
                            onClick={() =>
                              submitFeedback(
                                messages[
                                  index - 1
                                ]?.content ||
                                  "",
                                msg.content,
                                "Helpful"
                              )
                            }
                            className="bg-green-600 px-3 py-1 rounded text-sm"
                          >
                            👍
                          </button>

                          <button
                            onClick={() =>
                              submitFeedback(
                                messages[
                                  index - 1
                                ]?.content ||
                                  "",
                                msg.content,
                                "Not Helpful"
                              )
                            }
                            className="bg-red-600 px-3 py-1 rounded text-sm"
                          >
                            👎
                          </button>

                        </div>

                      )}

                    </div>

                  </div>

                )
              )}

              {loading && (
                <div className="text-gray-400 animate-pulse">
                  AI is thinking...
                </div>
              )}

              <div ref={chatEndRef}></div>

            </div>

          )}

        </div>

        {/* Input Bar */}
        <div className="border-t border-gray-800 p-4">

          <div className="flex gap-3">

            <textarea
              value={question}
              onChange={(e) =>
                setQuestion(
                  e.target.value
                )
              }
              onKeyDown={(e) => {
                if (
                  e.key === "Enter" &&
                  !e.shiftKey
                ) {
                  e.preventDefault();
                  askQuestion();
                }
              }}
              placeholder="Ask anything..."
              rows={1}
              className="flex-1 bg-gray-900 border border-gray-700 rounded-xl p-4"
            />

            <button
              onClick={
                startListening
              }
              className="bg-green-600 px-4 rounded-xl"
            >
              🎤
            </button>

            <button
              onClick={
                askQuestion
              }
              className="bg-blue-600 px-6 rounded-xl"
            >
              ➤
            </button>

          </div>

        </div>

      </div>

    </main>
  );
}