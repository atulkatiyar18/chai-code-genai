import { useParams } from 'react-router-dom';
import { useContext, useState } from 'react';
import { ChatContext } from '../context/ChatContext';

export default function ChatPage() {
  const { personId } = useParams<{ personId: string }>();
  const context = useContext(ChatContext);
  
  if (!context) return null;
  const { messages, sendMessage } = context;
  const [input, setInput] = useState('');

  const currentChat = messages[personId!] || [];

  const handleSend = () => {
    if (!input.trim()) return;
    sendMessage(personId!, input);
    setInput('');
  };

  return (
    <div className="flex flex-col h-screen p-4 bg-gray-50">
      <h1 className="text-xl font-bold mb-4 capitalize">Chat with {personId?.replace('-', ' ')}</h1>
      <div className="flex-1 overflow-y-auto space-y-4 mb-4">
        {currentChat.map(msg => (
          <div key={msg.id} className={`p-2 rounded max-w-xs ${msg.sender === 'user' ? 'bg-blue-500 text-white ml-auto' : 'bg-gray-200'}`}>
            {msg.text}
          </div>
        ))}
      </div>
      <div className="flex gap-2 border-t pt-2">
        <input 
          className="flex-1 border p-2 rounded"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Type a message..."
        />
        <button onClick={handleSend} className="bg-blue-600 text-white px-4 py-2 rounded">Send</button>
      </div>
    </div>
  );
}
