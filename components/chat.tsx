"use client";

import { Send } from "lucide-react";
import { Button } from "./ui/button";
import { Card } from "./ui/card";
import { Input } from "./ui/input";
const ChatContainer = () => {
  const isConnected = false;
  return (
    <div className="flex flex-col h-full p-4">
      <div className="flex items-center justify-between mb-4">
        <h1 className="text-2xl font-bold">Chat Room</h1>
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
      </div>
      <Card className="flex-1 overflow-hidden flex flex-col">
        {/* Here is chat list and other things */}
        <div className="flex gap-2 p-4 border-t">
          <Input
            placeholder="Type something..."
            className="flex-1"
            type="text"
            //   value={message}
            //   onChange={(e) => setMessage(e.target.value)}
            //   onKeyDown={(e) => {
            //     if (e.key === "Enter") {
            //       sendMessage();
            //     }
            //   }}
          />
          <Button
            type="submit"
            size="icon"
            // disabled={!message.trim()}
          >
            <Send className="h-4 w-4" />
          </Button>
        </div>
      </Card>
    </div>
  );
};

export default ChatContainer;
