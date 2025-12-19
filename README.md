🎓 Economics Study Tool - Interactive Learning Platform
An AI-powered interactive study tool inspired by NotebookLM, featuring audio dialogue mode and video summaries for economics education.
✨ Features

🎙️ Audio Two-Person Dialogue Mode: Interactive conversations with an AI economics tutor with text-to-speech
📹 Video Summaries: Embedded YouTube videos with AI-generated summaries and key points
📚 PDF Integration: Direct access to economics chapter materials
🎨 Beautiful UI: Modern, responsive design with Tailwind CSS
🤖 AI-Powered: Real-time responses using Claude Sonnet 4

🚀 Quick Start Guide
Prerequisites

Node.js (v14 or higher)
npm or yarn
A code editor (VS Code recommended)

Step 1: Create Project
Open your terminal and run:
bash# Create a new React app
npx create-react-app economics-study-tool

# Navigate to the project directory
cd economics-study-tool
Step 2: Install Dependencies
bash# Install required packages
npm install lucide-react

# Install Tailwind CSS
npm install -D tailwindcss postcss autoprefixer

# Initialize Tailwind
npx tailwindcss init -p
Step 3: Create Project Structure
Create the following folder structure:
economics-study-tool/
├── public/
│   └── index.html
├── src/
│   ├── components/
│   │   ├── AudioDialogue.jsx
│   │   ├── VideoSummaries.jsx
│   │   └── Header.jsx
│   ├── App.jsx
│   ├── index.jsx
│   └── index.css
├── package.json
├── tailwind.config.js
├── postcss.config.js
└── .gitignore
Step 4: Copy Files
Copy the contents of each file provided in the artifacts above:

tailwind.config.js - Tailwind configuration
postcss.config.js - PostCSS configuration
src/index.css - Global styles with Tailwind
src/index.jsx - React entry point
src/App.jsx - Main app component
src/components/Header.jsx - Header with navigation
src/components/AudioDialogue.jsx - AI dialogue interface
src/components/VideoSummaries.jsx - Video summaries section
public/index.html - HTML template

Step 5: Run the Application
bash# Start the development server
npm start
The app will open at http://localhost:3000 🎉
📖 How to Use
Audio Dialogue Mode

Click on "Audio Dialogue" tab
Select a topic (Supply & Demand, Market Equilibrium, etc.)
The AI tutor will greet you and introduce the topic
Click the speaker icon 🔊 to hear responses
Type your questions in the input field
Press Enter or click Send to ask

Video Summaries

Click on "Video Summaries" tab
Watch embedded YouTube videos
Review AI-generated summaries
Check key learning points
Access the chapter PDF

🎯 Features Breakdown
1. Interactive AI Tutor

Real-time conversation with Claude AI
Context-aware responses about economics
Natural language understanding
Continuous dialogue with memory

2. Text-to-Speech Audio

Browser-native speech synthesis
Adjustable speed and pitch
Play/pause controls
Works on all modern browsers

3. Video Integration

Embedded YouTube videos
Comprehensive summaries
Key point extraction
Direct PDF access

4. Modern UI/UX

Responsive design (mobile, tablet, desktop)
Smooth animations
Custom scrollbars
Gradient backgrounds
Shadow effects

🛠️ Technologies Used

React 18 - Frontend framework
Tailwind CSS - Styling
Lucide React - Icons
Claude Sonnet 4 - AI responses
Web Speech API - Text-to-speech
YouTube IFrame API - Video embedding

📁 File Structure Explained
src/
├── components/
│   ├── AudioDialogue.jsx    # AI chat interface with audio
│   ├── VideoSummaries.jsx   # Video player and summaries
│   └── Header.jsx           # Navigation and branding
├── App.jsx                  # Main app component
├── index.jsx               # React entry point
└── index.css              # Global styles + Tailwind
🔧 Customization
Adding More Topics
Edit src/components/AudioDialogue.jsx:
javascriptconst topics = [
  'Supply and Demand',
  'Market Equilibrium',
  'Your New Topic Here'
];
Adding More Videos
Edit src/components/VideoSummaries.jsx:
javascriptconst videoSummaries = [
  {
    title: "Your Video Title",
    youtubeId: "VIDEO_ID_HERE",
    summary: "Video description",
    keyPoints: ["Point 1", "Point 2"]
  }
];
Modifying Economics Context
Update the economicsContext variable in AudioDialogue.jsx to change the AI tutor's knowledge base.
🐛 Troubleshooting
Issue: Dependencies won't install
Solution: Try npm install --legacy-peer-deps
Issue: Tailwind styles not working
Solution: Make sure index.css includes the Tailwind directives
Issue: Audio not playing
Solution: Ensure browser allows audio playback (check browser settings)
Issue: Build errors
Solution: Clear node_modules and reinstall
bashrm -rf node_modules package-lock.json
npm install
📝 Important Notes

No API Key Required: The Claude API calls work without an API key in this environment
Browser Compatibility: Works on Chrome, Firefox, Safari, Edge (latest versions)
Text-to-Speech: Uses browser's built-in speech synthesis
Internet Required: For AI responses and video streaming

🚀 Building for Production
bash# Create production build
npm run build

# The build folder will contain optimized files
# Deploy the build folder to any static hosting service
📦 Deployment Options

Vercel: vercel --prod
Netlify: Drag & drop build folder
GitHub Pages: Use gh-pages package
AWS S3: Upload to S3 bucket

🎨 Color Scheme

Primary Blue: #2563eb
Secondary Purple: #9333ea
Success Green: #16a34a
Background: Gradient from blue-50 to purple-50

📄 License
This project is created for educational purposes.
🤝 Contributing
Feel free to fork this project and customize it for your needs!
📧 Support
If you encounter any issues, please check the troubleshooting section above.