"use client";

import { useState } from "react";
import ConversationSidebar from "@/components/admin/chat/ConversationSidebar";
import ChatWindow from "@/components/admin/chat/ChatWindow";
import {
  mockConversations,
  mockMessages,
  Conversation,
  Message,
} from "@/types/chatData";

export default function ChatPage() {
  const [selectedId, setSelectedId] = useState<number>(1);

  const selectedConversation = mockConversations.find(
    (c) => c.id === selectedId
  );

  const messages = selectedId === 1 ? mockMessages : [];

  return (
    <div className="flex h-screen overflow-hidden bg-gray-900">
      <ConversationSidebar
        conversations={mockConversations}
        selectedId={selectedId}
        onConversationSelect={setSelectedId}
      />
      <ChatWindow conversation={selectedConversation} messages={messages} />
    </div>
  );
}
