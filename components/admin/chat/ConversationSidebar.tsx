"use client";

import { FaSearch } from "react-icons/fa";
import { Conversation } from "@/types/chatData";

const Avatar = ({ name, avatarUrl }: { name: string; avatarUrl?: string }) => {
  if (avatarUrl) {
    return (
      <img
        src={avatarUrl}
        alt={name}
        className="w-10 h-10 rounded-full object-cover"
      />
    );
  }
  const initials = name
    .split(" ")
    .map((n) => n[0])
    .join("");
  return (
    <div className="w-10 h-10 rounded-full bg-green-600 text-white flex items-center justify-center font-bold">
      {initials.substring(0, 2)}
    </div>
  );
};

const ConversationItem = ({
  convo,
  isSelected,
  onSelect,
}: {
  convo: Conversation;
  isSelected: boolean;
  onSelect: () => void;
}) => (
  <button
    onClick={onSelect}
    className={`flex items-center w-full p-3 text-left transition-colors ${
      isSelected
        ? "bg-gray-700 border-r-4 border-green-500"
        : "hover:bg-gray-700"
    }`}
  >
    <Avatar name={convo.name} avatarUrl={convo.avatarUrl} />
    <div className="flex-grow ml-3">
      <div className="flex justify-between items-center">
        <h3 className="text-sm font-semibold text-gray-100">{convo.name}</h3>
        <span className="text-xs text-gray-400">{convo.timestamp}</span>
      </div>
      <div className="flex justify-between items-center mt-1">
        <p className="text-sm text-gray-400 truncate max-w-[180px]">
          {convo.lastMessage}
        </p>
        {convo.unreadCount && convo.unreadCount > 0 && (
          <span className="flex items-center justify-center text-xs text-white bg-green-500 rounded-full w-5 h-5 font-bold">
            {convo.unreadCount}
          </span>
        )}
      </div>
    </div>
  </button>
);

// Komponen Sidebar Utama
interface Props {
  conversations: Conversation[];
  selectedId: number;
  onConversationSelect: (id: number) => void;
}

export default function ConversationSidebar({
  conversations,
  selectedId,
  onConversationSelect,
}: Props) {
  return (
    <div className="w-96 flex-shrink-0 bg-gray-800 border-r border-gray-700 h-screen flex flex-col">
      {/* Search Bar */}
      <div className="p-4 border-b border-gray-700">
        <div className="relative">
          <input
            type="text"
            placeholder="Search"
            className="w-full pl-10 pr-4 py-2 bg-gray-700 rounded-full text-sm text-gray-200 placeholder-gray-400 focus:outline-none focus:ring-1 focus:ring-green-500"
          />
          <FaSearch className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" />
        </div>
      </div>

      {/* Filter Tabs */}
      <div className="p-4 flex space-x-2 border-b border-gray-700">
        <button className="px-3 py-1 text-sm font-medium text-white bg-green-600 rounded-full">
          All
        </button>
        <button className="px-3 py-1 text-sm font-medium text-gray-300 hover:bg-gray-700 rounded-full">
          Unread
        </button>
      </div>

      {/* Conversation List */}
      <div className="flex-grow overflow-y-auto">
        {conversations.map((convo) => (
          <ConversationItem
            key={convo.id}
            convo={convo}
            isSelected={convo.id === selectedId}
            onSelect={() => onConversationSelect(convo.id)}
          />
        ))}
      </div>
    </div>
  );
}
