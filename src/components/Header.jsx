import React from 'react';
import { BookOpen, MessageSquare, Video } from 'lucide-react';

const Header = ({ activeTab, setActiveTab }) => {
  return (
    <div className="bg-white rounded-2xl shadow-lg p-8 mb-6">
      <div className="flex items-center gap-4 mb-4">
        <BookOpen className="w-10 h-10 text-blue-600" />
        <div>
          <h1 className="text-4xl font-bold text-gray-800">Economics Study Tool</h1>
          <p className="text-gray-600">Interactive learning powered by AI</p>
        </div>
      </div>
      
      {/* Navigation Tabs */}
      <div className="flex gap-4 mt-6">
        <button
          onClick={() => setActiveTab('dialogue')}
          className={`flex items-center gap-2 px-6 py-3 rounded-lg font-semibold transition-all ${
            activeTab === 'dialogue'
              ? 'bg-blue-600 text-white shadow-md'
              : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
          }`}
        >
          <MessageSquare className="w-5 h-5" />
          Audio Dialogue
        </button>
        <button
          onClick={() => setActiveTab('videos')}
          className={`flex items-center gap-2 px-6 py-3 rounded-lg font-semibold transition-all ${
            activeTab === 'videos'
              ? 'bg-purple-600 text-white shadow-md'
              : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
          }`}
        >
          <Video className="w-5 h-5" />
          Video Summaries
        </button>
      </div>
    </div>
  );
};

export default Header;