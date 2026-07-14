import { useEffect, useRef, useState } from 'react';
import { io } from 'socket.io-client';
import customStyles from './styles/costomStyle';
const BACKEND_URL = import.meta.env.VITE_BACKEND_URL || 'http://localhost:5000';



export default function App() {
  const [username, setUsername] = useState('');
  const [typedUser, setTypedUser] = useState('');
  const [messages, setMessages] = useState([]);
  const [inputValue, setInputValue] = useState('');
  const [onlineUsers, setOnlineUsers] = useState([]);
  const [typingHint, setTypingHint] = useState('');
  const [connectionState, setConnectionState] = useState('Disconnected');
  const [errorMessage, setErrorMessage] = useState('');
  const [theme, setTheme] = useState('light');

  const socketRef = useRef(null);
  const scrollRef = useRef(null);
  const typingTimer = useRef(null);
  const lastTypingRef = useRef(false);

  useEffect(() => {
    document.body.dataset.theme = theme;
  }, [theme]);

  useEffect(() => {
    if (!username) return;

    const socket = io(BACKEND_URL, {
      transports: ['websocket', 'polling'],
      reconnectionAttempts: 5,
      timeout: 10000
    });

    socketRef.current = socket;

    socket.on('connect', () => {
      setConnectionState('Connected');
      setErrorMessage('');
      socket.emit('join_chat', username);
    });

    socket.on('disconnect', () => {
      setConnectionState('Disconnected');
    });

    socket.on('connect_error', () => {
      setConnectionState('Connection error');
      setErrorMessage('Unable to connect to backend. Check backend settings or environment.');
    });

    socket.on('online_users_update', (users) => {
      setOnlineUsers(users);
    });

    socket.on('receive_message', (message) => {
      setMessages((prev) => [...prev, message]);
    });

    socket.on('user_typing_update', (payload) => {
      setTypingHint(payload.typing ? `${payload.username} is composing...` : '');
    });

    fetch(`${BACKEND_URL}/api/messages`)
      .then((res) => res.json())
      .then((history) => setMessages(history))
      .catch((err) => {
        console.error('Failed to load history:', err);
        setErrorMessage('Message history could not be loaded.');
      });

    return () => {
      socket.emit('typing_status_change', { username, typing: false });
      socket.disconnect();
      setTypingHint('');
    };
  }, [username]);

  useEffect(() => {
    scrollRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, typingHint]);

  const emitTyping = (typing) => {
    if (!socketRef.current?.connected) return;
    socketRef.current.emit('typing_status_change', { username, typing });
    lastTypingRef.current = typing;
  };

  const handleInputChange = (event) => {
    const value = event.target.value;
    setInputValue(value);

    const isTyping = value.trim().length > 0;
    if (isTyping !== lastTypingRef.current) {
      emitTyping(isTyping);
    }

    if (typingTimer.current) {
      clearTimeout(typingTimer.current);
    }

    typingTimer.current = setTimeout(() => {
      emitTyping(false);
    }, 2000);
  };

  const handleSendMessage = async (event) => {
    event.preventDefault();
    if (!inputValue.trim()) return;

    const payload = { username, text: inputValue.trim() };
    try {
      const response = await fetch(`${BACKEND_URL}/api/messages`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload)
      });

      if (!response.ok) {
        throw new Error('Message send failed');
      }

      const savedMessage = await response.json();
      setMessages((prev) => [...prev, savedMessage]);
      socketRef.current?.emit('broadcast_message', savedMessage);
      emitTyping(false);
      setInputValue('');
    } catch (error) {
      console.error('Send failed:', error);
      setErrorMessage('Unable to send message.');
    }
  };

  const handleJoin = (event) => {
    event.preventDefault();
    if (typedUser.trim()) {
      setUsername(typedUser.trim());
    }
  };

  return (
    <div className="app-shell font-sans-vedaz min-h-screen overflow-x-hidden relative flex flex-col justify-between">
      <style>{customStyles}</style>

      <div className="stars absolute inset-0 pointer-events-none opacity-40 z-0" />
      <div className="absolute top-[-200px] left-[-200px] w-[500px] h-[500px] rounded-full bg-[#641368]/10 blur-[120px] pointer-events-none z-0" />
      <div className="absolute bottom-[-200px] right-[-200px] w-[500px] h-[500px] rounded-full bg-[#8a21b7]/10 blur-[120px] pointer-events-none z-0" />
      <header className="sticky z-10 border-b border-accent-strong surface backdrop-blur-md  top-0 py-4 px-6 md:px-12 flex flex-col md:flex-row items-center justify-between gap-4">
        <div className="flex items-center gap-3">
        
          <div>
            <h1 className="text-2xl font-serif-vedaz font-bold text-main tracking-wide flex items-center gap-2">
              MSG-ME <span className="text-xs tracking-normal font-sans text-secondary border border-[rgba(138,33,183,0.3)] px-2 py-0.5 rounded-full uppercase">Chats</span>
            </h1>
            {/* <p className="text-xs text-secondary">Real-time chat backed by Express, Socket.io, and MongoDB.</p> */}
          </div>
        </div>

        <div className="flex flex-col sm:flex-row items-start sm:items-center gap-3 sm:gap-4">
          <div className={`text-xs text-white bg-[#641368]/10 ${connectionState=='Connected' ? 'bg-green-500' : 'bg-red-500'}  border border-accent-strong px-3 py-1.5 rounded-full`}>
            {username ? connectionState : 'Please Join The Chats' }
          </div>
          <button
            type="button"
            onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}
            className="btn-toggle  text-xs px-3 py-1.5 rounded-full border transition hover:bg-opacity-90"
          >
            {theme === 'dark' ? 'Light Mode' : 'Dark Mode'}
          </button>
         { connectionState=="Connected"&&<div className="text-xs text-secondary px-3 py-1.5 rounded-full border ring-2 ring-violet-700"><span className=" text-transform: capitalize">{typedUser}</span></div>
       }
        </div>
      </header>

      <main className="sticky top-8 z-10 flex-1 max-w-7xl mx-auto w-full p-6 md:p-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          <div className="lg:col-span-7 flex flex-col">
            <div className="card border border-accent-strong rounded-2xl flex flex-col min-h-[550px] overflow-hidden glow-cosmic">
              <div className="surface-soft border-b border-accent-strong px-5 py-4 flex items-center justify-between">
                <div className="flex items-center gap-2">
                 
                  <h2 className="font-serif-vedaz text-main font-semibold tracking-wide">Messaging Room</h2>
                </div>
                <div className="text-xs text-secondary flex  gap-1">
                  
                 
                  <span className={` ${connectionState=="Connected" ? 'animate-pulse bg-green-500 ': 'bg-red-500'}   m-auto p-0 border  size-3 rounded-full`}></span>
                  
                    Live session portal
                </div>
              </div>

              {!username ? (
                <div className="flex-1 flex flex-col justify-center items-center p-8 text-center surface-strong">
                  <div className="w-16 h-16 rounded-full bg-[rgba(122,44,181,0.08)] border border-[rgba(138,33,183,0.3)] flex items-center justify-center mb-4 text-2xl text-secondary"> {typedUser ? typedUser[0].toUpperCase() : '...'}</div>
                  <h3 className="font-serif-vedaz text-xl text-main mb-2 font-bold">Welcome to Chats!</h3>
                  <p className="text-sm text-secondary max-w-xs mb-6">Choose a display name and connect to the real-time chat service.</p>
                  <form onSubmit={handleJoin} className="w-full max-w-sm space-y-3">
                    <input
                      type="text"
                      required
                      maxLength={20}
                      value={typedUser}
                      onChange={(event) => setTypedUser(event.target.value)}
                      placeholder="Your cosmic nickname..."
                      className="input-field w-full px-4 py-3 border rounded-xl placeholder:text-faint focus:outline-none focus:ring-1 focus:ring-[rgba(138,33,183,0.45)]"
                    />
                    <button
                      type="submit"
                      className="btn-accent w-full rounded-2xl px-4 py-3 text-sm font-semibold text-white transition glow-violet"
                    >
                      Join Chat
                    </button>
                  </form>
                </div>
              ) : (
                <div className="flex-1 flex flex-col h-full overflow-hidden">
                  <div className="flex-1 overflow-y-auto p-4 space-y-3 flex flex-col max-h-[434px] ">
                    {messages.map((message) => {
                      const isSelf = message.username === username;
                      return (
                        <div key={message._id || message.createdAt || message.timestamp || Math.random()} className={`flex flex-col ${isSelf ? 'items-end' : 'items-start'}`}>
                          <div className="text-[10px] text-faint mb-1 px-1 font-medium">{isSelf ? "Me" : message.username}</div>
                          <div className={`max-w-[190px] rounded-2xl px-3 py-2 text-xs border ${isSelf ? 'bg-[rgba(110,60,192,0.12)] text-main border-[rgba(138,33,183,0.18)] rounded-tr-none' : 'bg-surface-strong text-secondary border-[rgba(34,42,75,0.85)] rounded-tl-none'}`}>
                            <p className="leading-relaxed break-words whitespace-pre-line">{message.text}</p>
                          </div>
                          <span className="text-[9px] text-faint mt-1 px-1">
                            {new Date(message.createdAt || message.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                          </span>
                        </div>
                      );
                    })}
                    {typingHint && (
                      <div className="text-[10px] text-secondary italic font-medium animate-pulse">{typingHint}</div>
                    )}
                    <div ref={scrollRef} />
                  </div>

                  <form onSubmit={handleSendMessage} className="p-3 border-t border-[rgba(138,33,183,0.15)] surface-soft flex gap-2">
                    <input
                      type="text"
                      value={inputValue}
                      onChange={handleInputChange}
                      placeholder="Type your message..."
                      className="input-field flex-1 rounded-xl px-3 py-2 text-xs placeholder:text-faint focus:outline-none focus:ring-1 focus:ring-[rgba(138,33,183,0.45)]"
                    />
                    <button type="submit" className="btn-accent text-white font-bold px-3.5 py-2 rounded-xl text-xs transition hover:brightness-105">
                      Send
                    </button>
                  </form>
                </div>
              )}
            </div>
          </div>

          <div className="lg:col-span-5 flex flex-col gap-6">
            {/* <div className="panel border border-accent-strong rounded-2xl p-5 glow-cosmic">
              <h3 className="font-serif-vedaz text-main text-lg mb-3">Backend Status</h3>
              <div className="text-sm text-secondary space-y-3">
                <p>Backend URL: <span className="text-secondary">{BACKEND_URL}</span></p>
                <p>CORS origin: <span className="text-secondary">http://localhost:5173</span></p>
                <p>Messages are stored in MongoDB and broadcast with Socket.io.</p>
                {errorMessage && <p className="text-sm text-rose-400">{errorMessage}</p>}
              </div>
            </div> */}
 
            <div className="panel border border-accent-strong rounded-2xl p-5 glow-cosmic">
              <h3 className="font-serif-vedaz text-main text-lg mb-3">Online Members</h3>
              <div className="grid gap-2">
                {onlineUsers.length ? onlineUsers.map((user, index) => (
                  <span key={index} className="text-xs text-secondary surface-muted border border-accent px-3 py-2 rounded-full truncate">
                    {user}
                  </span>
                )) : (
                  <span className="text-xs text-faint">No active users yet.</span>
                )}
              </div>
            </div>
          </div>
        </div>
      </main>

    </div>
  );
}
