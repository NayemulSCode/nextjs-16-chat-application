"use client";

import { TPost } from "@/global/types";
import { useSocket } from "@/hooks/useSocket";
import { Send, Users } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { v4 as uuidv4 } from "uuid";
import Message from "./message";
import { Button } from "./ui/button";
import { Card } from "./ui/card";
import { Input } from "./ui/input";

const ChatContainer = () => {
  const socket = useSocket();
  const [message, setMessage] = useState("");
  const [messages, setMessages] = useState<TPost[]>([]);
  const [isConnected, setIsConnected] = useState(false);
  const [allUsers, setAllUsers] = useState<string[]>([]);
  const [typingUsers, setTypingUsers] = useState<string[]>([]);
  console.log("🚀 ~ ChatContainer ~ typingUsers:", typingUsers);
  console.log("🚀 ~ ChatContainer ~ allUsers:", allUsers);

  console.log("🚀 ~ ChatContainer ~ messages:", messages);
  // Track local typing state to avoid showing own typing indicator
  const isTypingRef = useRef(false);
  console.log("🚀 ~ ChatContainer ~ isTypingRef:", isTypingRef);
  const typingTimeoutRef = useRef<NodeJS.Timeout | null>(null);
  const sendMessage = () => {
    if (socket && message && socket.id) {
      const messageId = uuidv4(); // Generate ID on client side
      socket.emit("message", {
        id: messageId,
        text: message,
        sender: socket.id,
      });
      // Clear typing status
      if (isTypingRef.current) {
        socket.emit("stop-typing");
        isTypingRef.current = false;
      }
      setMessage("");
    }
  };

  // Handle typing indicators
  const handleTyping = () => {
    if (!socket) return;

    if (!isTypingRef.current) {
      socket.emit("start-typing");
      isTypingRef.current = true;
    }

    // Clear existing timeout
    if (typingTimeoutRef.current) {
      clearTimeout(typingTimeoutRef.current);
    }

    // Set timeout to stop typing after 1 second of inactivity
    typingTimeoutRef.current = setTimeout(() => {
      socket.emit("stop-typing");
      isTypingRef.current = false;
    }, 1000);
  };

  useEffect(() => {
    if (!socket) return;

    const handleConnect = () => {
      setIsConnected(true);
    };

    const handleDisconnect = () => {
      setIsConnected(false);
    };
    const handleMessage = (data: {
      id: string;
      text: string;
      sender: string;
    }) => {
      // Only add the message if it doesn't already exist
      setMessages((prev) => {
        if (prev.some((msg) => msg.id === data.id)) return prev;
        return [
          ...prev,
          {
            id: data.id,
            author: data.sender,
            content: data.text,
            reactions: [],
          },
        ];
      });
    };

    // set connected user
    const handleUserList = (users: string[]) => {
      setAllUsers(users);
    };

    // start typing
    const handleStartTyping = (userId: string) => {
      setTypingUsers((prev) => {
        if (!prev.includes(userId)) {
          return [...prev, userId];
        }
        return prev;
      });
    };
    // stop typing
    const handleStopTyping = (userId: string) => {
      setTypingUsers((prev) => prev.filter((id) => id !== userId));
    };
    socket.on("message", handleMessage);
    socket.on("connect", handleConnect);
    socket.on("disconnect", handleDisconnect);
    socket.on("user-list", handleUserList);
    socket.on("start-typing", handleStartTyping);
    socket.on("stop-typing", handleStopTyping);
    return () => {
      socket.off("message", handleMessage);
      socket.off("connect", handleConnect);
      socket.off("disconnect", handleDisconnect);
      socket.off("user-list", handleUserList);
      socket.off("start-typing", handleStartTyping);
      socket.off("stop-typing", handleStopTyping);
      if (typingTimeoutRef.current) {
        clearTimeout(typingTimeoutRef.current);
      }
    };
  }, [socket]);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    if (
      socket &&
      messages.length > 0 &&
      messages[messages.length - 1].author === socket.id
    ) {
      scrollToBottom();
    }
  }, [messages, socket]);

  const messagesEndRef = useRef<HTMLDivElement>(null);

  const [isAtBottom, setIsAtBottom] = useState(true);

  const handleScroll = () => {
    const container = messagesEndRef.current?.parentElement;
    if (container) {
      const isBottom =
        container.scrollHeight - container.scrollTop === container.clientHeight;
      setIsAtBottom(isBottom);
    }
  };

  useEffect(() => {
    const container = messagesEndRef.current?.parentElement;
    if (container) {
      container.addEventListener("scroll", handleScroll);
      return () => container.removeEventListener("scroll", handleScroll);
    }
  }, []);

  return (
    <div className="flex flex-col h-full p-4">
      <div className="flex items-center justify-between mb-4">
        <h1 className="text-2xl font-bold">Public Chat Room</h1>
        <div className="flex items-center gap-4">
          {/* Connection Status */}
          <div className="flex items-center gap-2">
            <div
              className={`w-3 h-3 rounded-full ${
                isConnected ? "bg-green-500" : "bg-red-500"
              }`}
            ></div>
            <span className="text-sm">
              {isConnected ? "Connected" : "Disconnected"}
            </span>
          </div>
          {/* Online Users */}
          <div className="flex items-center gap-2">
            <Users className="h-4 w-4" />
            <span className="text-sm">{allUsers.length} online</span>
          </div>
        </div>
      </div>
      <Card className="flex-1 overflow-hidden flex flex-col">
        {/* Message List */}
        <div className="flex-1 overflow-y-auto p-4 space-y-4">
          {messages.length === 0 ? (
            <div className="flex items-center justify-center h-full text-gray-500 dark:text-gray-400">
              No messages yet. Start a conversation!
            </div>
          ) : (
            socket &&
            messages.map((msg, index) => (
              <Message
                key={msg.id}
                postId={msg.id}
                socket={socket}
                author={msg.author}
                content={msg.content}
                reactions={msg.reactions}
                isLast={index === messages.length - 1}
              />
            ))
          )}
          {/* typing indicators */}
          {typingUsers.length > 0 && (
            <div className="px-4 py-2 text-sm text-gray-500 dark:text-gray-400">
              {typingUsers
                .filter((id) => id !== socket?.id) // Don't show own typing
                .map((id, index, array) => (
                  <span key={id}>
                    {index > 0 && index === array.length - 1
                      ? " and "
                      : index > 0
                      ? ", "
                      : ""}
                    User {id.slice(0, 5)} is typing...
                  </span>
                ))}
            </div>
          )}
          {/* end messages ref */}
          <div ref={messagesEndRef} />
        </div>
        {/* input  */}
        <div className="flex gap-2 p-4 border-t">
          <Input
            placeholder="Type something..."
            className="flex-1"
            type="text"
            value={message}
            onChange={(e) => {
              setMessage(e.target.value);
              handleTyping();
            }}
            onKeyDown={(e) => {
              if (e.key === "Enter") {
                sendMessage();
              }
            }}
          />
          <Button size="icon" onClick={sendMessage} disabled={!message.trim()}>
            <Send className="h-4 w-4" />
          </Button>
        </div>
      </Card>
    </div>
  );
};

export default ChatContainer;
