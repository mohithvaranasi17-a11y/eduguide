
import React, { useState, useRef, useEffect } from 'react';
import { Category, CollegeData, Message } from './types';
import { INITIAL_COLLEGE_DATA, CATEGORIES } from './constants';
import { classifyQuery, generateResponse } from './services/geminiService';
import { SendIcon, BotIcon, SettingsIcon } from './components/Icons';
import { AdminPanel } from './components/AdminPanel';

const App: React.FC = () => {
  const [collegeInfo, setCollegeInfo] = useState<Record<Category, CollegeData>>(INITIAL_COLLEGE_DATA);
  const [messages, setMessages] = useState<Message[]>([
    {
      id: 'welcome',
      role: 'assistant',
      content: "Hello! I'm EduGuide AI, your college helpdesk assistant. How can I help you today? I can provide information about Admissions, Examinations, Fees, Academics, Facilities, Scholarships, or Contact details.",
      timestamp: new Date()
    }
  ]);
  const [input, setInput] = useState('');
  const [isProcessing, setIsProcessing] = useState(false);
  const [isAdminOpen, setIsAdminOpen] = useState(false);
  const [currentClassification, setCurrentClassification] = useState<Category | null>(null);

  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, isProcessing]);

  const handleSend = async () => {
    if (!input.trim() || isProcessing) return;

    const userQuery = input.trim();
    const userMessage: Message = {
      id: Date.now().toString(),
      role: 'user',
      content: userQuery,
      timestamp: new Date()
    };

    setMessages(prev => [...prev, userMessage]);
    setInput('');
    setIsProcessing(true);
    setCurrentClassification(null);

    try {
      // 1. Classify the query
      const category = await classifyQuery(userQuery);
      setCurrentClassification(category);

      // 2. Get information from our dynamic knowledge base
      const context = collegeInfo[category].content;

      // 3. Generate response
      const history = messages.slice(-5).map(m => ({ role: m.role, content: m.content }));
      const botResponse = await generateResponse(userQuery, category, context, history);

      const botMessage: Message = {
        id: (Date.now() + 1).toString(),
        role: 'assistant',
        content: botResponse,
        category: category,
        timestamp: new Date()
      };

      setMessages(prev => [...prev, botMessage]);
    } catch (error) {
      console.error(error);
      const errorMessage: Message = {
        id: (Date.now() + 1).toString(),
        role: 'assistant',
        content: "I apologize, but I'm having trouble connecting right now. Please try again or contact the college administration office.",
        timestamp: new Date()
      };
      setMessages(prev => [...prev, errorMessage]);
    } finally {
      setIsProcessing(false);
    }
  };

  const handleUpdateCollegeInfo = (category: Category, content: string) => {
    setCollegeInfo(prev => ({
      ...prev,
      [category]: {
        ...prev[category],
        content,
        lastUpdated: new Date().toISOString()
      }
    }));
  };

  const onKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  return (
    <div className="flex h-screen bg-gray-50 overflow-hidden flex-col md:flex-row">
      {/* Sidebar - Desktop */}
      <aside className="hidden md:flex w-72 bg-white border-r flex-col shadow-sm">
        <div className="p-6 border-b">
          <div className="flex items-center gap-2 mb-2">
            <div className="bg-blue-600 p-2 rounded-lg">
              <BotIcon />
            </div>
            <h1 className="text-xl font-bold bg-gradient-to-r from-blue-700 to-indigo-600 bg-clip-text text-transparent">
              EduGuide AI
            </h1>
          </div>
          <p className="text-xs text-gray-500 font-medium">College Smart Helpdesk</p>
        </div>

        <div className="flex-1 overflow-y-auto p-4 space-y-6">
          <div>
            <h3 className="text-[10px] uppercase tracking-wider text-gray-400 font-bold mb-4 ml-2">Categories Covered</h3>
            <div className="space-y-1">
              {CATEGORIES.map(cat => (
                <div key={cat} className="flex items-center gap-3 p-2 rounded-lg hover:bg-blue-50 text-gray-600 transition-colors cursor-default group">
                  <div className="w-1.5 h-1.5 rounded-full bg-blue-300 group-hover:bg-blue-500"></div>
                  <span className="text-sm font-medium">{cat}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="bg-blue-50 rounded-xl p-4 border border-blue-100">
            <h4 className="text-xs font-bold text-blue-800 mb-1">Knowledge-Driven AI</h4>
            <p className="text-[11px] text-blue-600 leading-relaxed">
              Every query is classified instantly to fetch verified data from our official database.
            </p>
          </div>
        </div>

        <div className="p-4 border-t">
          <button 
            onClick={() => setIsAdminOpen(true)}
            className="w-full flex items-center justify-center gap-2 p-2 rounded-lg text-gray-600 hover:bg-gray-100 transition-colors text-sm font-semibold"
          >
            <SettingsIcon />
            Admin Settings
          </button>
        </div>
      </aside>

      {/* Main Chat Area */}
      <main className="flex-1 flex flex-col relative bg-white">
        {/* Mobile Header */}
        <header className="md:hidden flex items-center justify-between p-4 border-b bg-white/80 backdrop-blur sticky top-0 z-10">
          <div className="flex items-center gap-2">
            <div className="bg-blue-600 p-1.5 rounded text-white">
              <BotIcon />
            </div>
            <span className="font-bold">EduGuide AI</span>
          </div>
          <button onClick={() => setIsAdminOpen(true)} className="p-2 text-gray-500">
            <SettingsIcon />
          </button>
        </header>

        {/* Message View */}
        <div className="flex-1 overflow-y-auto p-4 md:p-8 space-y-6">
          {messages.map((m) => (
            <div 
              key={m.id} 
              className={`flex ${m.role === 'user' ? 'justify-end' : 'justify-start'} animate-fade-in`}
            >
              <div className={`max-w-[85%] md:max-w-[70%] rounded-2xl p-4 shadow-sm ${
                m.role === 'user' 
                  ? 'message-gradient-user text-white rounded-tr-none' 
                  : 'message-gradient-bot text-gray-800 rounded-tl-none border border-gray-100'
              }`}>
                {m.category && (
                  <span className="inline-block px-2 py-0.5 rounded-full bg-blue-100 text-blue-700 text-[10px] font-bold uppercase mb-2">
                    Topic: {m.category}
                  </span>
                )}
                <p className="text-sm leading-relaxed whitespace-pre-wrap">{m.content}</p>
                <div className={`mt-2 text-[10px] ${m.role === 'user' ? 'text-blue-100' : 'text-gray-400'}`}>
                  {m.timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                </div>
              </div>
            </div>
          ))}

          {isProcessing && (
            <div className="flex justify-start animate-pulse">
              <div className="bg-gray-100 rounded-2xl p-4 rounded-tl-none border border-gray-100">
                <div className="flex gap-1">
                  <span className="w-1.5 h-1.5 bg-gray-400 rounded-full animate-bounce"></span>
                  <span className="w-1.5 h-1.5 bg-gray-400 rounded-full animate-bounce [animation-delay:0.2s]"></span>
                  <span className="w-1.5 h-1.5 bg-gray-400 rounded-full animate-bounce [animation-delay:0.4s]"></span>
                </div>
                {currentClassification && (
                  <p className="text-[10px] text-gray-500 mt-2 italic font-medium">
                    Fetching {currentClassification} information...
                  </p>
                )}
              </div>
            </div>
          )}
          <div ref={messagesEndRef} />
        </div>

        {/* Input Bar */}
        <div className="p-4 md:p-8 bg-gradient-to-t from-white via-white to-transparent">
          <div className="max-w-4xl mx-auto relative group">
            <textarea
              rows={1}
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={onKeyPress}
              placeholder="Ask about admissions, fees, scholarship..."
              className="w-full pl-6 pr-14 py-4 bg-gray-50 border-2 border-gray-100 rounded-2xl focus:bg-white focus:border-blue-500 focus:ring-4 focus:ring-blue-100 outline-none transition-all resize-none shadow-sm text-sm"
              style={{ maxHeight: '150px' }}
            />
            <button
              onClick={handleSend}
              disabled={isProcessing || !input.trim()}
              className={`absolute right-3 top-1/2 -translate-y-1/2 p-2.5 rounded-xl text-white transition-all shadow-lg ${
                isProcessing || !input.trim() 
                  ? 'bg-gray-300 cursor-not-allowed' 
                  : 'bg-blue-600 hover:bg-blue-700 shadow-blue-200 active:scale-95'
              }`}
            >
              <SendIcon />
            </button>
          </div>
          <p className="text-center text-[10px] text-gray-400 mt-4">
            EduGuide AI can make mistakes. Verify critical information with the administrative office.
          </p>
        </div>
      </main>

      {/* Admin Panel Overlay */}
      {isAdminOpen && (
        <AdminPanel 
          collegeInfo={collegeInfo}
          onUpdate={handleUpdateCollegeInfo}
          onClose={() => setIsAdminOpen(false)}
        />
      )}
    </div>
  );
};

export default App;
