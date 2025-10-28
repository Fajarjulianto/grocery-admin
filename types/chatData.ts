export interface Message {
  id: string;
  type: "incoming" | "outgoing";
  text: string;
  timestamp: string;
}

export interface Conversation {
  id: number;
  name: string;
  avatarUrl?: string;
  lastMessage: string;
  timestamp: string;
  unreadCount?: number;
}

// Data Mockup Dummy

export const mockConversations: Conversation[] = [
  {
    id: 1,
    name: "Maria Averenko",
    avatarUrl: "https://i.pravatar.cc/150?img=47", // Gambar dummy
    lastMessage: "Hello! Sorry, the internet was turned off...",
    timestamp: "1:20 PM",
    unreadCount: 0,
  },
  {
    id: 2,
    name: "Mark Malik",
    avatarUrl: "https://i.pravatar.cc/150?img=68",
    lastMessage: "Thank you very much for your help!",
    timestamp: "1:00 PM",
    unreadCount: 1,
  },
  {
    id: 3,
    name: "Luy Robin",
    lastMessage: "I have no way to show my screen now, can I...",
    timestamp: "12:50 PM",
    unreadCount: 2,
  },
  {
    id: 4,
    name: "Martha Scott",
    lastMessage: "Thank you for choosing our platform!",
    timestamp: "1:11 PM",
  },
  {
    id: 5,
    name: "Sandy Prisley",
    lastMessage: "Thank you for choosing our platform!",
    timestamp: "12:50 PM",
  },
];

// Data pesan dummy untuk percakapan Maria Averenko (id: 1)
export const mockMessages: Message[] = [
  {
    id: "m1",
    type: "incoming",
    text: "Hello! Can I contact you for help in the chat bot customization? I have a problem with the chain of interactions. Can I call you?",
    timestamp: "12:38 PM",
  },
  {
    id: "m2",
    type: "outgoing",
    text: "Hello! Sure:), What time would you like to have a call?",
    timestamp: "12:38 PM",
  },
  {
    id: "m3",
    type: "incoming",
    text: "Hello! Sorry, the internet was turned off yesterday. Can we call you at 3:40 PM today?",
    timestamp: "12:38 PM",
  },
];
