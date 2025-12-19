import React, { useState, useRef, useEffect } from 'react';
import { MessageSquare, Volume2, Send, Loader2, Pause } from 'lucide-react';

const AudioDialogue = () => {
  const [messages, setMessages] = useState([]);
  const [inputMessage, setInputMessage] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [conversationHistory, setConversationHistory] = useState([]);
  const [isPlaying, setIsPlaying] = useState(false);
  const messagesEndRef = useRef(null);

  const economicsContext = `
  ECONOMICS CHAPTER CONTEXT:
  This is a comprehensive economics course covering fundamental concepts including:
  - Supply and Demand Analysis
  - Market Equilibrium
  - Price Elasticity
  - Consumer and Producer Surplus
  - Market Structures (Perfect Competition, Monopoly, Oligopoly)
  - Production and Cost Theory
  - Macroeconomic Indicators (GDP, Inflation, Unemployment)
  - Fiscal and Monetary Policy
  - International Trade and Exchange Rates
  
  VIDEO CONTENT REFERENCES:
  Video 1: Core economic principles and market mechanisms
  Video 2: Practical applications and exam preparation strategies
  `;

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const speakText = (text) => {
    if ('speechSynthesis' in window) {
      window.speechSynthesis.cancel();
      const utterance = new SpeechSynthesisUtterance(text);
      utterance.rate = 0.9;
      utterance.pitch = 1;
      utterance.volume = 1;
      
      utterance.onstart = () => setIsPlaying(true);
      utterance.onend = () => setIsPlaying(false);
      
      window.speechSynthesis.speak(utterance);
    }
  };

  const stopSpeaking = () => {
    if ('speechSynthesis' in window) {
      window.speechSynthesis.cancel();
      setIsPlaying(false);
    }
  };

  const handleSendMessage = async () => {
    if (!inputMessage.trim()) return;

    const userMessage = { role: 'user', content: inputMessage };
    setMessages(prev => [...prev, userMessage]);
    setInputMessage('');
    setIsLoading(true);

    const updatedHistory = [...conversationHistory, { role: 'user', content: inputMessage }];

    try {
      const response = await fetch('https://api.anthropic.com/v1/messages', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          model: 'claude-sonnet-4-20250514',
          max_tokens: 1000,
          system: `You are an expert economics tutor helping a student understand economic concepts. Use the following context to answer questions:

${economicsContext}

Provide clear, educational explanations with examples. If the student asks about specific topics from the chapter or videos, draw upon economic theory and practical applications. Be encouraging and supportive like a good teacher.`,
          messages: updatedHistory,
        }),
      });

      const data = await response.json();
      const assistantMessage = data.content
        .filter(item => item.type === 'text')
        .map(item => item.text)
        .join('\n');

      const assistantMsg = { role: 'assistant', content: assistantMessage };
      setMessages(prev => [...prev, assistantMsg]);
      setConversationHistory([...updatedHistory, { role: 'assistant', content: assistantMessage }]);

    } catch (error) {
      const errorMsg = { 
        role: 'assistant', 
        content: 'I apologize, but I encountered an error. Please try asking your question again.' 
      };
      setMessages(prev => [...prev, errorMsg]);
    } finally {
      setIsLoading(false);
    }
  };

  const handleKeyPress = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSendMessage();
    }
  };

  const startDialogue = async (topic) => {
    setMessages([]);
    setConversationHistory([]);
    setIsLoading(true);

    try {
      const response = await fetch('https://api.anthropic.com/v1/messages', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          model: 'claude-sonnet-4-20250514',
          max_tokens: 1000,
          system: `You are an enthusiastic economics teacher starting a lesson. Begin with a friendly greeting and introduce the topic of ${topic}. Make it engaging and ask if the student has any initial questions.

Use this context: ${economicsContext}`,
          messages: [
            { role: 'user', content: `Start a lesson on ${topic}` }
          ],
        }),
      });

      const data = await response.json();
      const welcomeMessage = data.content
        .filter(item => item.type === 'text')
        .map(item => item.text)
        .join('\n');

      const assistantMsg = { role: 'assistant', content: welcomeMessage };
      setMessages([assistantMsg]);
      setConversationHistory([{ role: 'assistant', content: welcomeMessage }]);
      speakText(welcomeMessage);

    } catch (error) {
      const errorMsg = { 
        role: 'assistant', 
        content: 'Hello! I\'m your economics tutor. What would you like to learn about today?' 
      };
      setMessages([errorMsg]);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="bg-white rounded-2xl shadow-lg p-8">
      <h2 className="text-2xl font-bold text-gray-800 mb-6 flex items-center gap-2">
        <MessageSquare className="w-6 h-6 text-blue-600" />
        Interactive Study Session
      </h2>

      {messages.length === 0 && (
        <div className="mb-8">
          <p className="text-gray-600 mb-6">Choose a topic to start your study session:</p>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {['Supply and Demand', 'Market Equilibrium', 'Elasticity', 'Market Structures'].map((topic) => (
              <button
                key={topic}
                onClick={() => startDialogue(topic)}
                className="p-4 bg-gradient-to-r from-blue-50 to-purple-50 rounded-lg hover:shadow-md transition-all text-left"
              >
                <h3 className="font-semibold text-gray-800">{topic}</h3>
                <p className="text-sm text-gray-600 mt-1">Start learning with AI tutor</p>
              </button>
            ))}
          </div>
        </div>
      )}

      {/* Chat Messages */}
      <div className="bg-gray-50 rounded-xl p-6 mb-4 h-96 overflow-y-auto">
        {messages.map((msg, idx) => (
          <div
            key={idx}
            className={`mb-4 flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}
          >
            <div
              className={`max-w-3xl p-4 rounded-2xl ${
                msg.role === 'user'
                  ? 'bg-blue-600 text-white'
                  : 'bg-white text-gray-800 shadow-md'
              }`}
            >
              <div className="flex items-start gap-3">
                {msg.role === 'assistant' && (
                  <button
                    onClick={() => speakText(msg.content)}
                    className="mt-1 p-2 hover:bg-gray-100 rounded-full transition-colors"
                    disabled={isPlaying}
                  >
                    <Volume2 className="w-4 h-4 text-blue-600" />
                  </button>
                )}
                <p className="whitespace-pre-wrap">{msg.content}</p>
              </div>
            </div>
          </div>
        ))}
        {isLoading && (
          <div className="flex justify-start">
            <div className="bg-white p-4 rounded-2xl shadow-md">
              <Loader2 className="w-6 h-6 text-blue-600 animate-spin" />
            </div>
          </div>
        )}
        <div ref={messagesEndRef} />
      </div>

      {/* Audio Controls */}
      {isPlaying && (
        <div className="mb-4 p-4 bg-blue-50 rounded-lg flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Volume2 className="w-5 h-5 text-blue-600" />
            <span className="text-sm font-medium text-gray-700">Playing audio...</span>
          </div>
          <button
            onClick={stopSpeaking}
            className="p-2 bg-red-500 text-white rounded-lg hover:bg-red-600 transition-colors"
          >
            <Pause className="w-4 h-4" />
          </button>
        </div>
      )}

      {/* Input Area */}
      <div className="flex gap-3">
        <input
          type="text"
          value={inputMessage}
          onChange={(e) => setInputMessage(e.target.value)}
          onKeyPress={handleKeyPress}
          placeholder="Ask a question about economics..."
          className="flex-1 p-4 border-2 border-gray-200 rounded-xl focus:border-blue-500 focus:outline-none"
          disabled={isLoading}
        />
        <button
          onClick={handleSendMessage}
          disabled={isLoading || !inputMessage.trim()}
          className="px-6 py-4 bg-blue-600 text-white rounded-xl hover:bg-blue-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
        >
          <Send className="w-5 h-5" />
        </button>
      </div>
    </div>
  );
};

export default AudioDialogue;