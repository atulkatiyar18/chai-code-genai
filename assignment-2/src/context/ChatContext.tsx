import { createContext, useState, ReactNode } from 'react';

type Message = { id: number; text: string; sender: 'user' | 'bot' };
interface ChatContextType {
  messages: { [key: string]: Message[] };
  sendMessage: (personId: string, text: string) => void;
}

export const ChatContext = createContext<ChatContextType | undefined>(undefined);

export const ChatProvider = ({ children }: { children: ReactNode }) => {
  const [messages, setMessages] = useState<{ [key: string]: Message[] }>({
    'person-1': [],
    'person-2': [],
  });

  const sendMessage = (personId: string, text: string) => {
    const newMessage: Message = { id: Date.now(), text, sender: 'user' };
    setMessages(prev => ({
      ...prev,
      [personId]: [...(prev[personId] || []), newMessage]
    }));
  };

  return (
    <ChatContext.Provider value={{ messages, sendMessage }}>
      {children}
    </ChatContext.Provider>
  );
};
