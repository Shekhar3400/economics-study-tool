import React, { useState } from 'react';
import Header from './components/Header';
import AudioDialogue from './components/AudioDialogue';
import VideoSummaries from './components/VideoSummaries';

function App() {
  const [activeTab, setActiveTab] = useState('dialogue');

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50">
      <div className="max-w-7xl mx-auto p-6">
        <Header activeTab={activeTab} setActiveTab={setActiveTab} />
        
        {activeTab === 'dialogue' && <AudioDialogue />}
        {activeTab === 'videos' && <VideoSummaries />}
      </div>
    </div>
  );
}

export default App;