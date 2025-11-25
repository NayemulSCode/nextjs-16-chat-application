"use client";

import { useEffect, useState } from "react";
import { Socket } from "socket.io-client";

export default function Message({
  postId,
  socket,
  author,
  content,
  reactions,
  isLast,
}: {
  postId: string;
  socket: Socket;
  author: string;
  content: string;
  reactions: { [key: string]: string[] };
  isLast: boolean;
}) {
  const [localReactions, setLocalReactions] = useState<{
    [key: string]: string[];
  }>({});
  const [userReactions, setUserReactions] = useState<{
    [key: string]: string;
  }>({});

  useEffect(() => {
    const userReactionsForThisMessage: { [key: string]: string } = {};
    Object.entries(reactions).forEach(([emoji, users]) => {
      if (users.includes(socket.id)) {
        userReactionsForThisMessage[emoji] = socket.id;
      }
    });
    setUserReactions(userReactionsForThisMessage);
  }, [reactions, socket.id]);

  // Listen for reaction events from other users

  useEffect(() => {
    if (!socket) return;
    const handleReaction = (data: {
      postId: string;
      emoji: string;
      action: "add" | "remove";
      userId: string;
    }) => {
      if (data.postId !== postId) return;
      setLocalReactions((prev) => {
        const updatedReactions = { ...prev }; // আগের reactions copy
        // Reaction ADD করার logic
        if (data.action === "add") {
          if (!updatedReactions[data.emoji]) {
            updatedReactions[data.emoji] = []; // নতুন emoji array
          }
          if (!updatedReactions[data.emoji].includes(data.userId)) {
            updatedReactions[data.emoji] = [
              ...updatedReactions[data.emoji],
              data.userId, // user ID add করো
            ];
          }
        } else {
          // Reaction REMOVE করার logic
          if (updatedReactions[data.emoji]) {
            updatedReactions[data.emoji] = updatedReactions[data.emoji].filter(
              (id) => id !== data.userId // এই user কে remove করো
            );
            if (updatedReactions[data.emoji].length === 0) {
              delete updatedReactions[data.emoji]; // emoji array খালি হলে delete করো
            }
          }
        }

        return updatedReactions;
      });
    };
    socket.on("reaction", handleReaction);

    return () => {
      socket.off("reaction", handleReaction);
    };
  }, [socket, postId]);
  // handle reaction click
  const handleReaction = (emoji: string) => {
    if (!socket) return;
    if (userReactions[emoji]) {
      const updatedReactions = { ...localReactions };
      // Remove reaction
      if (updatedReactions[emoji]) {
        updatedReactions[emoji] = updatedReactions[emoji].filter(
          (id) => id !== socket.id
        );
        if (updatedReactions[emoji].length === 0) {
          delete updatedReactions[emoji];
        }
      }
      setLocalReactions(updatedReactions);
      const updatedUserReactions = { ...userReactions };
      delete updatedUserReactions[emoji];
      setUserReactions(updatedUserReactions);
      // Emit to server
      socket.emit("reaction", {
        postId,
        emoji,
        action: "remove",
        userId: socket.id,
      });
    } else {
      // Add reaction
      const updatedReactions = { ...localReactions };
      if (!updatedReactions[emoji]) {
        updatedReactions[emoji] = [];
      }
      if (!updatedReactions[emoji].includes(socket.id)) {
        updatedReactions[emoji] = [...updatedReactions[emoji], socket.id];
      }
      setLocalReactions(updatedReactions);
      const updatedUserReactions = { ...userReactions, [emoji]: socket.id };
      setUserReactions(updatedUserReactions);
      // Emit to server
      socket.emit("reaction", {
        postId,
        emoji,
        action: "add",
        userId: socket.id,
      });
    }
  };
  // Common emojis for reactions
  const reactionEmojis = ["👍", "👎", "❤️", "😂", "😮", "😢", "👏"];
  return (
    <div
      className={`flex gap-2 w-fit ${
        author === socket.id ? "mr-0 ml-auto" : "ml-0"
      } ${isLast ? "mb-10" : "m-2"}`}
    >
      <div className="flex flex-col w-[300px]">
        <div className="break-word relative rounded-lg border border-gray-200 bg-white text-black p-4">
          {content}
        </div>
        {/* Reactions */}
        <div className="flex flex-wrap gap-1 mt-2">
          {Object.entries(localReactions).map(([emoji, users]) => (
            <button
              key={emoji}
              className={`text-sm px-2 py-1 rounded-full flex items-center gap-1 ${
                userReactions[emoji]
                  ? "bg-blue-200 dark:bg-blue-700"
                  : "bg-gray-200 dark:bg-gray-700"
              }`}
              onClick={() => handleReaction(emoji)}
            >
              <span>{emoji}</span>
              <span>{users.length}</span>
            </button>
          ))}
          {/* Reaction buttons */}
          {reactionEmojis.map((emoji) => (
            <button
              key={emoji}
              className={`text-lg p-1 rounded-full hover:bg-gray-300 dark:hover:bg-gray-600 ${
                userReactions[emoji] ? "bg-blue-200 dark:bg-blue-700" : ""
              }`}
              onClick={() => handleReaction(emoji)}
              aria-label={`React with ${emoji}`}
            >
              {emoji}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
