import React from 'react';
import { Youtube, FileText } from 'lucide-react';

const VideoSummaries = () => {
  const videoSummaries = [
    {
      title: "Core Economic Principles",
      youtubeId: "Ec19ljjvlCI", // ✅ FIXED
      summary: "This video covers fundamental economic concepts including supply and demand, market equilibrium, and the factors that influence price determination in competitive markets.",
      keyPoints: [
        "Understanding supply and demand curves",
        "Market equilibrium and price mechanisms",
        "Factors affecting market dynamics",
        "Real-world applications of economic theory"
      ]
    },
    {
      title: "Exam Preparation Guide",
      youtubeId: "Z_S0VA4jKes", // ✅ FIXED
      summary: "Strategic approach to economics exams, focusing on common question types, effective answer structures, and time management techniques.",
      keyPoints: [
        "Common exam question patterns",
        "Diagram drawing techniques",
        "Essay structure for economics",
        "Time management strategies"
      ]
    }
  ];

  return (
    <div className="space-y-6">
      <div className="bg-white rounded-2xl shadow-lg p-8">
        <h2 className="text-2xl font-bold text-gray-800 mb-6 flex items-center gap-2">
          <Youtube className="w-6 h-6 text-red-600" />
          Video Learning Resources
        </h2>

        {videoSummaries.map((video, idx) => (
          <div key={idx} className="mb-8 last:mb-0">
            <div className="aspect-video bg-gray-900 rounded-xl overflow-hidden mb-4">
              <iframe
                width="100%"
                height="100%"
                src={`https://www.youtube.com/embed/${video.youtubeId}`}
                title={video.title}
                frameBorder="0"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
              ></iframe>
            </div>

            <h3 className="text-xl font-bold text-gray-800 mb-3">{video.title}</h3>
            <p className="text-gray-600 mb-4">{video.summary}</p>

            <div className="bg-gradient-to-r from-purple-50 to-blue-50 rounded-xl p-6">
              <h4 className="font-semibold text-gray-800 mb-3">Key Points:</h4>
              <ul className="space-y-2">
                {video.keyPoints.map((point, pointIdx) => (
                  <li key={pointIdx} className="flex items-start gap-2">
                    <span className="text-purple-600 mt-1">•</span>
                    <span className="text-gray-700">{point}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        ))}
      </div>

      {/* Chapter Reference */}
      <div className="bg-white rounded-2xl shadow-lg p-8">
        <h3 className="text-xl font-bold text-gray-800 mb-4 flex items-center gap-2">
          <FileText className="w-6 h-6 text-green-600" />
          Chapter Reference
        </h3>
        <p className="text-gray-600 mb-4">
          Access the full economics chapter PDF for detailed reading and study notes.
        </p>
        <a
          href="https://drive.google.com/file/d/1K9tjpEljoDnYXwW1y4jt_gxW1753lxBW/view?usp=drive_link"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 px-6 py-3 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors"
        >
          <FileText className="w-5 h-5" />
          Open Chapter PDF
        </a>
      </div>
    </div>
  );
};

export default VideoSummaries;
