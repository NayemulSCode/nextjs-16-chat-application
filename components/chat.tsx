"use client";

import { Send } from "lucide-react";
import { Button } from "./ui/button";
import { Card } from "./ui/card";
import { Input } from "./ui/input";
import { v4 as uuidv4 } from "uuid";
import { useSocket } from "@/hooks/useSocket";
import { useEffect, useRef, useState } from "react";
import { TPost } from "@/global/types";
import Message from "./message";

const ChatContainer = () => {
    const socket = useSocket();
    const [message, setMessage] = useState("");
    const [messages, setMessages] = useState<TPost[]>([]);
    console.log("🚀 ~ ChatContainer ~ messages:", messages)
    const sendMessage = () => {
      if (socket && message && socket.id) {
        const messageId = uuidv4(); // Generate ID on client side
        socket.emit("message", {
          id: messageId,
          text: message,
          sender: socket.id,
        });

        setMessage("");
      }
    };

    useEffect(() => {
      if (!socket) return;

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

      socket.on("message", handleMessage);

      return () => {
        socket.off("message", handleMessage);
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
          container.scrollHeight - container.scrollTop ===
          container.clientHeight;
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
        <h1 className="text-2xl font-bold">Chat Room</h1>
        <div className="flex items-center gap-2">
          {/* <div
            className={`w-3 h-3 rounded-full ${
              isConnected ? "bg-green-500" : "bg-red-500"
            }`}
          ></div>
          <span className="text-sm">
            {isConnected ? "Connected" : "Disconnected"}
          </span> */}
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
          <div ref={messagesEndRef} />
        </div>
        {/* input  */}
        <div className="flex gap-2 p-4 border-t">
          <Input
            placeholder="Type something..."
            className="flex-1"
            type="text"
            value={message}
            onChange={(e) => setMessage(e.target.value)}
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
