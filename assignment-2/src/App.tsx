import { BrowserRouter, Routes, Route, Link } from 'react-router-dom';
import { ChatProvider } from './context/ChatContext';
import ChatPage from './pages/ChatPage';

function App() {
  return (
    <ChatProvider>
      <BrowserRouter>
        <div className="flex h-screen">
          <nav className="w-64 bg-gray-900 text-white p-4">
            <h2 className="text-xl font-bold mb-6">Chat App</h2>
            <ul className="space-y-2">
              <li><Link to="/chat/person-1" className="block p-2 hover:bg-gray-700 rounded">Person 1</Link></li>
              <li><Link to="/chat/person-2" className="block p-2 hover:bg-gray-700 rounded">Person 2</Link></li>
            </ul>
          </nav>
          <main className="flex-1">
            <Routes>
              <Route path="/" element={<div className="p-10">Select a chat to start.</div>} />
              <Route path="/chat/:personId" element={<ChatPage />} />
            </Routes>
          </main>
        </div>
      </BrowserRouter>
    </ChatProvider>
  );
}

export default App;
