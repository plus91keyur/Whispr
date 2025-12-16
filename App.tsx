import React, { useState, useEffect, useCallback } from 'react';
import ModeSelection from './components/ModeSelection';
import TimerHeader from './components/TimerHeader';
import ChatInterface from './components/ChatInterface';
import SessionEnded from './components/SessionEnded';
import { AppState, ChatMode, Message } from './types';
import { startGeminiSession, sendMessageToGemini } from './services/geminiService';
import { Loader2 } from 'lucide-react';

// Simple UUID generator
const generateId = () => Math.random().toString(36).substring(2, 15);

const TIMER_DURATION = 7 * 60; // 7 minutes in seconds

export default function App() {
  const [appState, setAppState] = useState<AppState>('home');
  const [chatMode, setChatMode] = useState<ChatMode>(null);
  const [timeLeft, setTimeLeft] = useState(TIMER_DURATION);
  const [messages, setMessages] = useState<Message[]>([]);
  const [suggestions, setSuggestions] = useState<string[]>([]);
  const [isTyping, setIsTyping] = useState(false);
  const [isSending, setIsSending] = useState(false);

  // Timer Logic
  useEffect(() => {
    let interval: any;

    if (appState === 'chatting' && timeLeft > 0) {
      interval = setInterval(() => {
        setTimeLeft((prev) => {
          if (prev <= 1) {
            handleEndSession();
            return 0;
          }
          return prev - 1;
        });
      }, 1000);
    }

    return () => clearInterval(interval);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [appState, timeLeft]);

  // Handle Mode Selection
  const handleModeSelect = async (mode: 'h2h' | 'ai') => {
    setChatMode(mode);
    setAppState('matching');

    try {
      // Simulate connection delay for effect
      const delay = Math.random() * 2000 + 1000;
      await new Promise(resolve => setTimeout(resolve, delay));
      
      // Initialize Gemini
      await startGeminiSession(mode);

      // Start Chat
      setAppState('chatting');
      setTimeLeft(TIMER_DURATION);
      setSuggestions([]);
      
      // Initial System Message
      const sysMsg: Message = {
        id: generateId(),
        text: mode === 'ai' ? 'Connected to The Confidant.' : 'Connected to Anonymous Peer.',
        sender: 'system',
        timestamp: new Date()
      };
      setMessages([sysMsg]);

      // If AI mode, we wait for user. If Peer mode, maybe peer starts.
      if (mode === 'h2h') {
        // For H2H sim, send a fake message first sometimes
        if (Math.random() > 0.5) {
           setTimeout(async () => {
             setIsTyping(true);
             const result = await sendMessageToGemini("Start the conversation with a casual greeting or a question about gossip.");
             setIsTyping(false);
             addMessage(result.text, 'peer');
             setSuggestions(result.suggestions);
           }, 1500);
        } else {
            // If user goes first, give some starter suggestions
            setSuggestions(["Anyone here?", "I have a secret...", "Hello?"]);
        }
      } else {
        // AI Mode
        setSuggestions(["I need to vent.", "Can you keep a secret?", "Hello Confidant."]);
      }

    } catch (error) {
      console.error("Failed to start session", error);
      setAppState('home');
      alert("Failed to connect. Please check API Key configuration.");
    }
  };

  const addMessage = (text: string, sender: Message['sender']) => {
    setMessages(prev => [...prev, {
      id: generateId(),
      text,
      sender,
      timestamp: new Date()
    }]);
  };

  const handleSendMessage = async (text: string) => {
    addMessage(text, 'me');
    setSuggestions([]); // Clear suggestions once user sends
    setIsSending(true);
    setIsTyping(true);

    try {
      // Send to Gemini (which acts as AI or simulates Peer)
      const result = await sendMessageToGemini(text);
      
      // Simulate "reading/typing" time based on length
      const readingDelay = Math.min(result.text.length * 20, 2000); 
      
      setTimeout(() => {
        setIsTyping(false);
        setIsSending(false);
        addMessage(result.text, chatMode === 'ai' ? 'ai' : 'peer');
        setSuggestions(result.suggestions);
      }, readingDelay);

    } catch (error) {
      setIsTyping(false);
      setIsSending(false);
      console.error("Error sending message", error);
    }
  };

  const handleEndSession = useCallback(() => {
    // DESTROY DATA
    setMessages([]); // Wipe messages from memory
    setSuggestions([]);
    setAppState('ended');
    setChatMode(null);
  }, []);

  const handleRestart = () => {
    setAppState('home');
    setTimeLeft(TIMER_DURATION);
    // Double check data is wiped
    setMessages([]);
    setSuggestions([]);
  };

  // Render Screens
  if (appState === 'home') {
    return <ModeSelection onSelectMode={handleModeSelect} />;
  }

  if (appState === 'matching') {
    return (
      <div className="flex flex-col items-center justify-center min-h-screen bg-whispr-900 text-white">
        <Loader2 className="animate-spin text-whispr-500 mb-4" size={48} />
        <h2 className="text-xl font-medium animate-pulse">
          {chatMode === 'h2h' ? 'Scanning anonymous network...' : 'Summoning The Confidant...'}
        </h2>
        <p className="text-whispr-300 text-sm mt-2">Encrypting channel...</p>
      </div>
    );
  }

  if (appState === 'ended') {
    return <SessionEnded onRestart={handleRestart} />;
  }

  return (
    <div className="bg-whispr-900 min-h-screen text-white font-sans">
      <TimerHeader 
        timeLeft={timeLeft} 
        onEndSession={handleEndSession}
        mode={chatMode || 'ai'} 
      />
      
      <ChatInterface 
        messages={messages} 
        onSendMessage={handleSendMessage}
        isTyping={isTyping}
        isSending={isSending}
        suggestions={suggestions}
      />
    </div>
  );
}