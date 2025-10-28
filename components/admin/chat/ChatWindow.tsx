"use client";

import { Conversation, Message } from "@/types/chatData";
import { FaPaperclip, FaPaperPlane } from "react-icons/fa";

const MessageItem = ({ msg }: { msg: Message }) => {
  const isOutgoing = msg.type === "outgoing";
  return (
    <div className={`flex ${isOutgoing ? "justify-end" : "justify-start"}`}>
      <div
        className={`max-w-md p-3 rounded-lg ${
          isOutgoing
            ? "bg-green-600 text-white rounded-br-none"
            : "bg-gray-700 text-gray-100 rounded-bl-none"
        }`}
      >
        <p>{msg.text}</p>
        <span className="block text-xs text-right mt-1 opacity-60">
          {msg.timestamp}
        </span>
      </div>
    </div>
  );
};

interface Props {
  conversation?: Conversation;
  messages: Message[];
}

export default function ChatWindow({ conversation, messages }: Props) {
  if (!conversation) {
    return (
      <div className="flex-1 flex items-center justify-center h-screen bg-gray-900">
        <p className="text-gray-500">Select a conversation to start chatting</p>
      </div>
    );
  }

  return (
    <div className="flex-1 flex flex-col h-screen bg-gray-900">
      {/* Header Chat */}
      <div className="flex items-center justify-between p-4 bg-gray-800 border-b border-gray-700">
        <div>
          <h2 className="text-lg font-semibold text-gray-100">
            {conversation.name}
          </h2>
          <p className="text-sm text-green-500">Online</p>
        </div>
      </div>

      {/* Riwayat Pesan */}
      <div className="flex-grow p-6 bg-gray-900 overflow-y-auto space-y-4">
        {messages.map((msg) => (
          <MessageItem key={msg.id} msg={msg} />
        ))}
      </div>

      {/* Input Pesan */}
      <div className="p-4 bg-gray-800 border-t border-gray-700">
        <div className="flex items-center space-x-3">
          <button className="text-gray-400 hover:text-green-400">
            <FaPaperclip size={20} />
          </button>
          <input
            type="text"
            placeholder="Type a message..."
            className="flex-grow px-4 py-2 bg-gray-700 rounded-full text-sm text-gray-200 placeholder-gray-400 focus:outline-none focus:ring-1 focus:ring-green-500"
          />
          <button className="p-3 bg-green-600 text-white rounded-full hover:bg-green-700">
            <FaPaperPlane size={16} />
          </button>
        </div>
      </div>
    </div>
  );
}
