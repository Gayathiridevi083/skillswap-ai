import React, { useState, useEffect } from 'react';
import { Users, Briefcase, Award, Zap, CheckCircle, Clock, DollarSign, Star, Shield, TrendingUp, ChevronRight, Search, Filter, Send, Upload, AlertCircle, Check, X, MessageSquare, Eye, Calendar, Target, BookOpen, Rocket, Menu, Bell, Settings, LogOut, Home, FileText, CreditCard, BarChart3, PlusCircle, Edit, Trash2, RefreshCw, ExternalLink } from 'lucide-react';

// Mock API Call Simulation
const wait = (ms) => new Promise(resolve => setTimeout(resolve, ms));

// Initial Mock Data
const MOCK_TASKS = [
  {
    id: 1,
    title: "Design Instagram Carousel for Product Launch",
    company: "TechStart Inc.",
    companyLogo: "🚀",
    category: "Design",
    skill: "Poster Design",
    budget: 2500,
    deadline: "3 days",
    difficulty: "Intermediate",
    description: "Create a 10-slide Instagram carousel announcing our new AI product. Must include brand colors and modern design aesthetic.",
    requirements: ["Adobe Illustrator/Figma", "Portfolio required", "Experience with tech brands"],
    applicants: 12,
    rating: 4.8,
    postedTime: "2 hours ago"
  },
  {
    id: 2,
    title: "Fix React Component Bug in Dashboard",
    company: "DataViz Solutions",
    companyLogo: "📊",
    category: "Development",
    skill: "Website Debugging",
    budget: 1800,
    deadline: "1 day",
    difficulty: "Beginner",
    description: "Our analytics dashboard has a rendering issue with the chart component. Need someone to identify and fix the bug.",
    requirements: ["React.js knowledge", "Debugging experience", "GitHub familiarity"],
    applicants: 8,
    rating: 4.9,
    postedTime: "5 hours ago"
  },
  {
    id: 3,
    title: "Edit 3-Minute Product Demo Video",
    company: "AppCraft Studios",
    companyLogo: "🎬",
    category: "Content & Media",
    skill: "Video Editing",
    budget: 3500,
    deadline: "5 days",
    difficulty: "Advanced",
    description: "Edit raw footage into a polished product demo with transitions, text overlays, and background music.",
    requirements: ["Adobe Premiere/Final Cut Pro", "Motion graphics skills", "Previous demo reel"],
    applicants: 15,
    rating: 4.7,
    postedTime: "1 day ago"
  },
  {
    id: 4,
    title: "Create Brand Logo and Style Guide",
    company: "GreenLeaf Organics",
    companyLogo: "🌿",
    category: "Design",
    skill: "Logo Design",
    budget: 4000,
    deadline: "7 days",
    difficulty: "Intermediate",
    description: "Design a modern, eco-friendly logo and basic brand style guide for organic food startup.",
    requirements: ["Illustrator proficiency", "Brand design portfolio", "3+ revisions included"],
    applicants: 20,
    rating: 4.6,
    postedTime: "3 hours ago"
  },
  {
    id: 5,
    title: "SEO Optimization for Blog Posts",
    company: "ContentHub Media",
    companyLogo: "📝",
    category: "Digital Marketing",
    skill: "SEO Optimization",
    budget: 2000,
    deadline: "4 days",
    difficulty: "Beginner",
    description: "Optimize 10 existing blog posts for search engines with keyword research and meta descriptions.",
    requirements: ["SEO tools knowledge", "Content writing basics", "Analytics understanding"],
    applicants: 6,
    rating: 4.5,
    postedTime: "6 hours ago"
  },
  {
    id: 6,
    title: "Transcribe 2-Hour Podcast Episode",
    company: "Startup Stories Podcast",
    companyLogo: "🎙️",
    category: "Data & Research",
    skill: "Transcription",
    budget: 1500,
    deadline: "2 days",
    difficulty: "Beginner",
    description: "Accurate transcription of podcast interview with timestamps. Clean, formatted text required.",
    requirements: ["Attention to detail", "Fast typing speed", "Audio transcription tools"],
    applicants: 10,
    rating: 4.8,
    postedTime: "4 hours ago"
  }
];

const SKILL_CATEGORIES = [
  {
    name: "Design",
    icon: "🎨",
    skills: ["Poster Design", "Logo Design", "UI/UX Design", "Infographic Creation", "Banner Design"],
    count: 156
  },
  {
    name: "Development",
    icon: "💻",
    skills: ["Website Debugging", "Front-end Development", "API Integration", "WordPress Customization", "Mobile Debugging"],
    count: 203
  },
  {
    name: "Content & Media",
    icon: "🎬",
    skills: ["Video Editing", "Photo Editing", "Content Writing", "Translation", "Voiceover"],
    count: 189
  },
  {
    name: "Digital Marketing",
    icon: "📈",
    skills: ["Social Media Management", "SEO Optimization", "Email Marketing", "Analytics"],
    count: 142
  },
  {
    name: "Data & Research",
    icon: "📊",
    skills: ["Data Entry", "Market Research", "Survey Analysis", "Spreadsheet Automation"],
    count: 98
  }
];

// AI Question Generator Component
const AIQualificationTest = ({ task, onPass, onFail }) => {
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [answers, setAnswers] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [showResults, setShowResults] = useState(false);
  const [score, setScore] = useState(0);

  // Generate questions based on task
  const questions = [
    {
      id: 1,
      type: "multiple-choice",
      question: `Which design principle is most important for creating ${task.title.toLowerCase()}?`,
      options: [
        "Hierarchy and visual flow",
        "Using as many fonts as possible",
        "Filling all available space",
        "Random color selection"
      ],
      correct: 0
    },
    {
      id: 2,
      type: "scenario",
      question: "The client requests major changes 1 day before deadline. How do you respond?",
      options: [
        "Ignore the message until after deadline",
        "Explain timeline constraints and offer reasonable alternatives",
        "Accept everything without discussing feasibility",
        "Cancel the project immediately"
      ],
      correct: 1
    },
    {
      id: 3,
      type: "technical",
      question: `What tool would you primarily use for ${task.skill}?`,
      options: [
        "Microsoft Word",
        task.category === "Design" ? "Adobe Illustrator/Figma" : task.category === "Development" ? "VS Code" : "Adobe Premiere",
        "PowerPoint",
        "Notepad"
      ],
      correct: 1
    },
    {
      id: 4,
      type: "time-estimation",
      question: "Based on the task description, what's a realistic completion time?",
      options: [
        "30 minutes",
        "2-4 hours for quality work",
        "15 minutes",
        "1 week for a simple task"
      ],
      correct: 1
    },
    {
      id: 5,
      type: "portfolio",
      question: "How would you showcase your previous work for this task?",
      options: [
        "Don't show any previous work",
        "Share organized portfolio with similar projects and explain process",
        "Send random unrelated files",
        "Just describe it verbally"
      ],
      correct: 1
    }
  ];

  const handleAnswer = (questionId, answerIndex) => {
    setAnswers({ ...answers, [questionId]: answerIndex });
  };

  const handleSubmit = async () => {
    setIsSubmitting(true);
    await wait(2000);
    
    // Calculate score
    let correctAnswers = 0;
    questions.forEach(q => {
      if (answers[q.id] === q.correct) correctAnswers++;
    });
    
    const finalScore = (correctAnswers / questions.length) * 100;
    setScore(finalScore);
    setShowResults(true);
    setIsSubmitting(false);
    
    // Pass/Fail threshold is 70%
    if (finalScore >= 70) {
      setTimeout(() => onPass(finalScore), 2000);
    } else {
      setTimeout(() => onFail(finalScore), 2000);
    }
  };

  if (showResults) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-indigo-50 via-white to-purple-50 flex items-center justify-center p-6">
        <div className="max-w-2xl w-full bg-white rounded-2xl shadow-2xl p-8 border border-indigo-100">
          <div className="text-center">
            {score >= 70 ? (
              <>
                <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <CheckCircle className="w-12 h-12 text-green-600" />
                </div>
                <h2 className="text-3xl font-bold text-gray-900 mb-2">Congratulations! 🎉</h2>
                <p className="text-lg text-gray-600 mb-6">You passed the qualification test!</p>
                <div className="bg-green-50 rounded-xl p-6 mb-6">
                  <div className="text-5xl font-bold text-green-600 mb-2">{score.toFixed(0)}%</div>
                  <p className="text-gray-700">You got {Math.round(questions.length * score / 100)} out of {questions.length} questions correct</p>
                </div>
                <p className="text-gray-600 mb-6">You can now access this task and submit your work!</p>
              </>
            ) : (
              <>
                <div className="w-20 h-20 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <X className="w-12 h-12 text-red-600" />
                </div>
                <h2 className="text-3xl font-bold text-gray-900 mb-2">Not Quite There Yet</h2>
                <p className="text-lg text-gray-600 mb-6">Keep learning and try again!</p>
                <div className="bg-red-50 rounded-xl p-6 mb-6">
                  <div className="text-5xl font-bold text-red-600 mb-2">{score.toFixed(0)}%</div>
                  <p className="text-gray-700">You need 70% to qualify (You got {Math.round(questions.length * score / 100)}/{questions.length})</p>
                </div>
                <p className="text-gray-600 mb-6">Review the skill requirements and try again in 24 hours, or take our recommended courses.</p>
              </>
            )}
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-50 via-white to-purple-50 p-6">
      <div className="max-w-4xl mx-auto">
        <div className="bg-white rounded-2xl shadow-xl border border-indigo-100 overflow-hidden">
          {/* Header */}
          <div className="bg-gradient-to-r from-indigo-600 to-purple-600 p-6 text-white">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-2xl font-bold">AI Qualification Test</h2>
              <div className="bg-white/20 rounded-full px-4 py-1 text-sm font-medium">
                Question {currentQuestion + 1} of {questions.length}
              </div>
            </div>
            <p className="text-indigo-100">Testing your skills for: {task.title}</p>
            
            {/* Progress Bar */}
            <div className="mt-4 bg-white/20 rounded-full h-2">
              <div 
                className="bg-white rounded-full h-2 transition-all duration-300"
                style={{ width: `${((currentQuestion + 1) / questions.length) * 100}%` }}
              />
            </div>
          </div>

          {/* Question */}
          <div className="p-8">
            <div className="mb-8">
              <div className="inline-block bg-indigo-100 text-indigo-700 px-3 py-1 rounded-full text-sm font-medium mb-4">
                {questions[currentQuestion].type.replace('-', ' ').toUpperCase()}
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-6">
                {questions[currentQuestion].question}
              </h3>
              
              <div className="space-y-3">
                {questions[currentQuestion].options.map((option, index) => (
                  <button
                    key={index}
                    onClick={() => handleAnswer(questions[currentQuestion].id, index)}
                    className={`w-full text-left p-4 rounded-xl border-2 transition-all ${
                      answers[questions[currentQuestion].id] === index
                        ? 'border-indigo-600 bg-indigo-50'
                        : 'border-gray-200 hover:border-indigo-300 bg-white'
                    }`}
                  >
                    <div className="flex items-center">
                      <div className={`w-6 h-6 rounded-full border-2 flex items-center justify-center mr-3 ${
                        answers[questions[currentQuestion].id] === index
                          ? 'border-indigo-600 bg-indigo-600'
                          : 'border-gray-300'
                      }`}>
                        {answers[questions[currentQuestion].id] === index && (
                          <Check className="w-4 h-4 text-white" />
                        )}
                      </div>
                      <span className="text-gray-700 font-medium">{option}</span>
                    </div>
                  </button>
                ))}
              </div>
            </div>

            {/* Navigation */}
            <div className="flex justify-between items-center pt-6 border-t">
              <button
                onClick={() => setCurrentQuestion(Math.max(0, currentQuestion - 1))}
                disabled={currentQuestion === 0}
                className="px-6 py-2 text-gray-600 font-medium disabled:opacity-50 disabled:cursor-not-allowed hover:text-gray-900"
              >
                Previous
              </button>
              
              {currentQuestion === questions.length - 1 ? (
                <button
                  onClick={handleSubmit}
                  disabled={Object.keys(answers).length !== questions.length || isSubmitting}
                  className="px-8 py-3 bg-gradient-to-r from-indigo-600 to-purple-600 text-white rounded-xl font-bold disabled:opacity-50 disabled:cursor-not-allowed hover:shadow-lg transition-all"
                >
                  {isSubmitting ? 'Evaluating...' : 'Submit Test'}
                </button>
              ) : (
                <button
                  onClick={() => setCurrentQuestion(Math.min(questions.length - 1, currentQuestion + 1))}
                  disabled={answers[questions[currentQuestion].id] === undefined}
                  className="px-8 py-3 bg-gradient-to-r from-indigo-600 to-purple-600 text-white rounded-xl font-bold disabled:opacity-50 disabled:cursor-not-allowed hover:shadow-lg transition-all flex items-center gap-2"
                >
                  Next Question
                  <ChevronRight className="w-5 h-5" />
                </button>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

// Student Verification Component
const VerificationFlow = ({ onComplete }) => {
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState({
    linkedIn: '',
    email: '',
    university: '',
    studentId: null,
    emailVerified: false
  });
  const [isVerifying, setIsVerifying] = useState(false);

  const handleSubmit = async () => {
    setIsVerifying(true);
    await wait(2000);
    setIsVerifying(false);
    
    if (step < 4) {
      setStep(step + 1);
    } else {
      onComplete();
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-indigo-50 flex items-center justify-center p-6">
      <div className="max-w-2xl w-full">
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold text-gray-900 mb-2">Student Verification</h1>
          <p className="text-gray-600">Complete these steps to access SkillSwap AI</p>
        </div>

        {/* Progress Steps */}
        <div className="flex justify-between mb-8">
          {[1, 2, 3, 4].map((s) => (
            <div key={s} className="flex items-center flex-1">
              <div className={`w-10 h-10 rounded-full flex items-center justify-center font-bold ${
                s < step ? 'bg-green-500 text-white' :
                s === step ? 'bg-indigo-600 text-white' :
                'bg-gray-200 text-gray-500'
              }`}>
                {s < step ? <Check className="w-6 h-6" /> : s}
              </div>
              {s < 4 && <div className={`flex-1 h-1 mx-2 ${s < step ? 'bg-green-500' : 'bg-gray-200'}`} />}
            </div>
          ))}
        </div>

        <div className="bg-white rounded-2xl shadow-xl p-8 border border-indigo-100">
          {step === 1 && (
            <div>
              <h2 className="text-2xl font-bold text-gray-900 mb-4">LinkedIn Profile</h2>
              <p className="text-gray-600 mb-6">Your LinkedIn must show current college enrollment</p>
              <input
                type="url"
                placeholder="https://linkedin.com/in/yourprofile"
                value={formData.linkedIn}
                onChange={(e) => setFormData({...formData, linkedIn: e.target.value})}
                className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:border-indigo-600 focus:outline-none mb-4"
              />
              <button
                onClick={handleSubmit}
                disabled={!formData.linkedIn || isVerifying}
                className="w-full py-3 bg-gradient-to-r from-indigo-600 to-purple-600 text-white rounded-xl font-bold disabled:opacity-50 hover:shadow-lg transition-all"
              >
                {isVerifying ? 'Verifying...' : 'Continue'}
              </button>
            </div>
          )}

          {step === 2 && (
            <div>
              <h2 className="text-2xl font-bold text-gray-900 mb-4">College Email</h2>
              <p className="text-gray-600 mb-6">Use your official .edu or college domain email</p>
              <input
                type="email"
                placeholder="student@university.edu"
                value={formData.email}
                onChange={(e) => setFormData({...formData, email: e.target.value})}
                className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:border-indigo-600 focus:outline-none mb-4"
              />
              <input
                type="text"
                placeholder="University Name"
                value={formData.university}
                onChange={(e) => setFormData({...formData, university: e.target.value})}
                className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:border-indigo-600 focus:outline-none mb-4"
              />
              <button
                onClick={handleSubmit}
                disabled={!formData.email || !formData.university || isVerifying}
                className="w-full py-3 bg-gradient-to-r from-indigo-600 to-purple-600 text-white rounded-xl font-bold disabled:opacity-50 hover:shadow-lg transition-all"
              >
                {isVerifying ? 'Sending Verification Email...' : 'Send Verification'}
              </button>
            </div>
          )}

          {step === 3 && (
            <div>
              <h2 className="text-2xl font-bold text-gray-900 mb-4">Upload Student ID</h2>
              <p className="text-gray-600 mb-6">Clear photo of your college ID card</p>
              <div className="border-2 border-dashed border-gray-300 rounded-xl p-8 text-center hover:border-indigo-600 transition-all cursor-pointer mb-4">
                <Upload className="w-12 h-12 text-gray-400 mx-auto mb-2" />
                <p className="text-gray-600">Click to upload or drag and drop</p>
                <p className="text-sm text-gray-400 mt-1">PNG, JPG up to 10MB</p>
              </div>
              <button
                onClick={handleSubmit}
                disabled={isVerifying}
                className="w-full py-3 bg-gradient-to-r from-indigo-600 to-purple-600 text-white rounded-xl font-bold disabled:opacity-50 hover:shadow-lg transition-all"
              >
                {isVerifying ? 'Processing...' : 'Upload & Continue'}
              </button>
            </div>
          )}

          {step === 4 && (
            <div className="text-center">
              <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <CheckCircle className="w-12 h-12 text-green-600" />
              </div>
              <h2 className="text-2xl font-bold text-gray-900 mb-2">Verification Complete!</h2>
              <p className="text-gray-600 mb-6">Your account will be reviewed within 24 hours</p>
              <button
                onClick={handleSubmit}
                className="px-8 py-3 bg-gradient-to-r from-indigo-600 to-purple-600 text-white rounded-xl font-bold hover:shadow-lg transition-all"
              >
                Go to Dashboard
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

// Main App Component
const SkillSwapAI = () => {
  const [currentView, setCurrentView] = useState('landing'); // landing, student-dashboard, company-dashboard, verification, task-detail, qualification-test
  const [userType, setUserType] = useState(null); // 'student' or 'company'
  const [isVerified, setIsVerified] = useState(false);
  const [selectedTask, setSelectedTask] = useState(null);
  const [userStats, setUserStats] = useState({
    tasksCompleted: 23,
    earnings: 45600,
    successRate: 94,
    rating: 4.8,
    activeTasks: 2
  });
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [isPro, setIsPro] = useState(false);

  // Landing Page
  const LandingPage = () => (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900">
      {/* Navigation */}
      <nav className="border-b border-white/10 bg-black/20 backdrop-blur-xl">
        <div className="max-w-7xl mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-gradient-to-br from-indigo-400 to-purple-600 rounded-xl flex items-center justify-center">
                <Zap className="w-6 h-6 text-white" />
              </div>
              <span className="text-2xl font-bold text-white">SkillSwap AI</span>
            </div>
            <div className="flex items-center gap-4">
              <button className="px-4 py-2 text-white hover:text-indigo-300 transition-colors">Features</button>
              <button className="px-4 py-2 text-white hover:text-indigo-300 transition-colors">Pricing</button>
              <button 
                onClick={() => {
                  setUserType('student');
                  setCurrentView('verification');
                }}
                className="px-6 py-2 bg-white/10 text-white rounded-xl hover:bg-white/20 transition-all border border-white/20"
              >
                Sign In
              </button>
              <button 
                onClick={() => {
                  setUserType('student');
                  setCurrentView('verification');
                }}
                className="px-6 py-2 bg-gradient-to-r from-indigo-500 to-purple-600 text-white rounded-xl font-bold hover:shadow-xl hover:shadow-purple-500/50 transition-all"
              >
                Get Started
              </button>
            </div>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <div className="max-w-7xl mx-auto px-6 pt-20 pb-16">
        <div className="text-center mb-16">
          <div className="inline-block bg-gradient-to-r from-indigo-500/20 to-purple-500/20 border border-indigo-500/30 rounded-full px-6 py-2 mb-6">
            <span className="text-indigo-300 font-medium">🚀 AI-Powered Student Freelancing</span>
          </div>
          <h1 className="text-7xl font-bold text-white mb-6 leading-tight">
            Turn Your Skills Into
            <br />
            <span className="bg-gradient-to-r from-indigo-400 via-purple-400 to-pink-400 text-transparent bg-clip-text">
              Real Income
            </span>
          </h1>
          <p className="text-xl text-gray-300 mb-8 max-w-2xl mx-auto">
            Verified students meet real startups. AI-powered matching ensures you only work on tasks you're qualified for.
          </p>
          <div className="flex items-center justify-center gap-4">
            <button 
              onClick={() => {
                setUserType('student');
                setCurrentView('verification');
              }}
              className="px-8 py-4 bg-gradient-to-r from-indigo-600 to-purple-600 text-white rounded-xl font-bold text-lg hover:shadow-2xl hover:shadow-purple-500/50 transition-all flex items-center gap-2"
            >
              Start as Student
              <ChevronRight className="w-5 h-5" />
            </button>
            <button 
              onClick={() => {
                setUserType('company');
                setIsVerified(true);
                setCurrentView('company-dashboard');
              }}
              className="px-8 py-4 bg-white/10 text-white rounded-xl font-bold text-lg hover:bg-white/20 transition-all border border-white/20"
            >
              Post a Task
            </button>
          </div>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-4 gap-6 mb-20">
          {[
            { label: 'Verified Students', value: '12,000+', icon: Users },
            { label: 'Tasks Completed', value: '45,000+', icon: CheckCircle },
            { label: 'Total Earned', value: '₹2.4Cr', icon: DollarSign },
            { label: 'Avg Rating', value: '4.8/5', icon: Star }
          ].map((stat, i) => (
            <div key={i} className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-2xl p-6 text-center hover:bg-white/10 transition-all">
              <stat.icon className="w-8 h-8 text-indigo-400 mx-auto mb-2" />
              <div className="text-3xl font-bold text-white mb-1">{stat.value}</div>
              <div className="text-gray-400 text-sm">{stat.label}</div>
            </div>
          ))}
        </div>

        {/* Features */}
        <div className="grid grid-cols-3 gap-8 mb-20">
          {[
            {
              icon: Shield,
              title: 'AI Skill Verification',
              description: 'Get tested before accessing tasks. No more under-qualified applications.'
            },
            {
              icon: Zap,
              title: 'Instant Matching',
              description: 'Our AI matches you with tasks that fit your skills and schedule perfectly.'
            },
            {
              icon: DollarSign,
              title: 'Secure Payments',
              description: 'Escrow system ensures you get paid when work is approved. No chasing clients.'
            },
            {
              icon: Award,
              title: 'Build Portfolio',
              description: 'Every completed task adds to your verified portfolio with company reviews.'
            },
            {
              icon: TrendingUp,
              title: 'Skill Growth',
              description: 'AI recommends learning paths based on market demand and your performance.'
            },
            {
              icon: Users,
              title: 'Student-Only',
              description: 'Compete only with fellow students. Verified academic status required.'
            }
          ].map((feature, i) => (
            <div key={i} className="bg-gradient-to-br from-white/5 to-white/10 backdrop-blur-xl border border-white/10 rounded-2xl p-8 hover:border-indigo-500/50 transition-all group">
              <div className="w-14 h-14 bg-gradient-to-br from-indigo-500 to-purple-600 rounded-xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                <feature.icon className="w-7 h-7 text-white" />
              </div>
              <h3 className="text-xl font-bold text-white mb-2">{feature.title}</h3>
              <p className="text-gray-400">{feature.description}</p>
            </div>
          ))}
        </div>

        {/* Categories */}
        <div className="mb-20">
          <h2 className="text-4xl font-bold text-white text-center mb-12">Popular Skill Categories</h2>
          <div className="grid grid-cols-5 gap-6">
            {SKILL_CATEGORIES.map((category, i) => (
              <div key={i} className="bg-gradient-to-br from-white/5 to-white/10 backdrop-blur-xl border border-white/10 rounded-2xl p-6 text-center hover:border-indigo-500/50 transition-all cursor-pointer group">
                <div className="text-5xl mb-3">{category.icon}</div>
                <div className="text-lg font-bold text-white mb-1">{category.name}</div>
                <div className="text-indigo-400 font-medium">{category.count} tasks</div>
              </div>
            ))}
          </div>
        </div>

        {/* CTA */}
        <div className="bg-gradient-to-r from-indigo-600 to-purple-600 rounded-3xl p-12 text-center">
          <h2 className="text-4xl font-bold text-white mb-4">Ready to Start Earning?</h2>
          <p className="text-xl text-indigo-100 mb-8">Join thousands of students building real-world experience</p>
          <button 
            onClick={() => {
              setUserType('student');
              setCurrentView('verification');
            }}
            className="px-8 py-4 bg-white text-indigo-600 rounded-xl font-bold text-lg hover:shadow-2xl transition-all"
          >
            Create Free Account
          </button>
        </div>
      </div>
    </div>
  );

  // Student Dashboard
  const StudentDashboard = () => {
    const filteredTasks = MOCK_TASKS.filter(task => {
      const matchesSearch = task.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                           task.company.toLowerCase().includes(searchQuery.toLowerCase());
      const matchesCategory = selectedCategory === 'All' || task.category === selectedCategory;
      return matchesSearch && matchesCategory;
    });

    return (
      <div className="min-h-screen bg-gradient-to-br from-gray-50 to-indigo-50">
        {/* Top Navigation */}
        <nav className="bg-white border-b border-gray-200 sticky top-0 z-50">
          <div className="max-w-7xl mx-auto px-6 py-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-8">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-gradient-to-br from-indigo-600 to-purple-600 rounded-xl flex items-center justify-center">
                    <Zap className="w-6 h-6 text-white" />
                  </div>
                  <span className="text-xl font-bold text-gray-900">SkillSwap AI</span>
                </div>
                <div className="flex items-center gap-6">
                  <button className="flex items-center gap-2 text-indigo-600 font-medium">
                    <Home className="w-5 h-5" />
                    Dashboard
                  </button>
                  <button className="flex items-center gap-2 text-gray-600 hover:text-gray-900">
                    <Briefcase className="w-5 h-5" />
                    My Tasks
                  </button>
                  <button className="flex items-center gap-2 text-gray-600 hover:text-gray-900">
                    <Award className="w-5 h-5" />
                    Portfolio
                  </button>
                  <button className="flex items-center gap-2 text-gray-600 hover:text-gray-900">
                    <BookOpen className="w-5 h-5" />
                    Learn
                  </button>
                </div>
              </div>
              <div className="flex items-center gap-4">
                {!isPro && (
                  <button 
                    onClick={() => setIsPro(true)}
                    className="px-4 py-2 bg-gradient-to-r from-amber-500 to-orange-500 text-white rounded-lg font-bold text-sm flex items-center gap-2 hover:shadow-lg transition-all"
                  >
                    <Rocket className="w-4 h-4" />
                    Upgrade to Pro
                  </button>
                )}
                <button className="relative p-2 text-gray-600 hover:text-gray-900">
                  <Bell className="w-6 h-6" />
                  <span className="absolute top-1 right-1 w-2 h-2 bg-red-500 rounded-full"></span>
                </button>
                <div className="flex items-center gap-3 pl-4 border-l">
                  <div className="w-10 h-10 bg-gradient-to-br from-indigo-400 to-purple-500 rounded-full flex items-center justify-center text-white font-bold">
                    JS
                  </div>
                  <div>
                    <div className="text-sm font-medium text-gray-900">John Student</div>
                    <div className="text-xs text-gray-500">MIT • {isPro ? '⭐ Pro' : 'Free'}</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </nav>

        <div className="max-w-7xl mx-auto px-6 py-8">
          {/* Stats Cards */}
          <div className="grid grid-cols-5 gap-6 mb-8">
            <div className="bg-white rounded-2xl p-6 border border-indigo-100 shadow-sm">
              <div className="flex items-center justify-between mb-2">
                <DollarSign className="w-8 h-8 text-green-600" />
                <TrendingUp className="w-5 h-5 text-green-500" />
              </div>
              <div className="text-3xl font-bold text-gray-900 mb-1">₹{userStats.earnings.toLocaleString()}</div>
              <div className="text-sm text-gray-600">Total Earnings</div>
            </div>
            <div className="bg-white rounded-2xl p-6 border border-indigo-100 shadow-sm">
              <CheckCircle className="w-8 h-8 text-indigo-600 mb-2" />
              <div className="text-3xl font-bold text-gray-900 mb-1">{userStats.tasksCompleted}</div>
              <div className="text-sm text-gray-600">Completed Tasks</div>
            </div>
            <div className="bg-white rounded-2xl p-6 border border-indigo-100 shadow-sm">
              <Star className="w-8 h-8 text-amber-500 mb-2" />
              <div className="text-3xl font-bold text-gray-900 mb-1">{userStats.rating}</div>
              <div className="text-sm text-gray-600">Average Rating</div>
            </div>
            <div className="bg-white rounded-2xl p-6 border border-indigo-100 shadow-sm">
              <Target className="w-8 h-8 text-purple-600 mb-2" />
              <div className="text-3xl font-bold text-gray-900 mb-1">{userStats.successRate}%</div>
              <div className="text-sm text-gray-600">Success Rate</div>
            </div>
            <div className="bg-gradient-to-br from-indigo-600 to-purple-600 rounded-2xl p-6 text-white shadow-lg">
              <Clock className="w-8 h-8 mb-2" />
              <div className="text-3xl font-bold mb-1">{userStats.activeTasks}</div>
              <div className="text-sm text-indigo-100">Active Tasks</div>
            </div>
          </div>

          {/* Search and Filters */}
          <div className="bg-white rounded-2xl p-6 mb-8 border border-indigo-100 shadow-sm">
            <div className="flex items-center gap-4 mb-4">
              <div className="flex-1 relative">
                <Search className="w-5 h-5 text-gray-400 absolute left-4 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  placeholder="Search tasks, companies, or skills..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full pl-12 pr-4 py-3 border-2 border-gray-200 rounded-xl focus:border-indigo-600 focus:outline-none"
                />
              </div>
              <button className="px-6 py-3 bg-indigo-600 text-white rounded-xl font-medium flex items-center gap-2 hover:bg-indigo-700 transition-colors">
                <Filter className="w-5 h-5" />
                Filters
              </button>
            </div>
            <div className="flex items-center gap-3">
              <button
                onClick={() => setSelectedCategory('All')}
                className={`px-4 py-2 rounded-lg font-medium transition-colors ${
                  selectedCategory === 'All' 
                    ? 'bg-indigo-100 text-indigo-700' 
                    : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                }`}
              >
                All Tasks
              </button>
              {SKILL_CATEGORIES.map((cat) => (
                <button
                  key={cat.name}
                  onClick={() => setSelectedCategory(cat.name)}
                  className={`px-4 py-2 rounded-lg font-medium transition-colors ${
                    selectedCategory === cat.name 
                      ? 'bg-indigo-100 text-indigo-700' 
                      : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                  }`}
                >
                  {cat.icon} {cat.name}
                </button>
              ))}
            </div>
          </div>

          {/* Task Grid */}
          <div className="grid grid-cols-2 gap-6">
            {filteredTasks.map((task) => (
              <div key={task.id} className="bg-white rounded-2xl border border-gray-200 hover:border-indigo-300 hover:shadow-xl transition-all overflow-hidden group">
                {/* Task Header */}
                <div className="p-6 border-b border-gray-100">
                  <div className="flex items-start justify-between mb-4">
                    <div className="flex items-center gap-3">
                      <div className="w-12 h-12 bg-gradient-to-br from-indigo-400 to-purple-500 rounded-xl flex items-center justify-center text-2xl">
                        {task.companyLogo}
                      </div>
                      <div>
                        <div className="font-medium text-gray-900">{task.company}</div>
                        <div className="flex items-center gap-2 text-sm text-gray-500">
                          <Star className="w-4 h-4 text-amber-500 fill-amber-500" />
                          {task.rating} • {task.postedTime}
                        </div>
                      </div>
                    </div>
                    <div className="px-3 py-1 bg-indigo-100 text-indigo-700 rounded-full text-sm font-medium">
                      {task.difficulty}
                    </div>
                  </div>
                  <h3 className="text-xl font-bold text-gray-900 mb-2 group-hover:text-indigo-600 transition-colors">
                    {task.title}
                  </h3>
                  <p className="text-gray-600 text-sm line-clamp-2">{task.description}</p>
                </div>

                {/* Task Details */}
                <div className="p-6">
                  <div className="flex items-center gap-4 mb-4 text-sm">
                    <div className="flex items-center gap-1 text-gray-600">
                      <DollarSign className="w-4 h-4" />
                      <span className="font-bold text-gray-900">₹{task.budget.toLocaleString()}</span>
                    </div>
                    <div className="flex items-center gap-1 text-gray-600">
                      <Clock className="w-4 h-4" />
                      {task.deadline}
                    </div>
                    <div className="flex items-center gap-1 text-gray-600">
                      <Users className="w-4 h-4" />
                      {task.applicants} applied
                    </div>
                  </div>
                  
                  <div className="flex flex-wrap gap-2 mb-4">
                    {task.requirements.slice(0, 2).map((req, i) => (
                      <span key={i} className="px-3 py-1 bg-gray-100 text-gray-700 rounded-full text-xs font-medium">
                        {req}
                      </span>
                    ))}
                    {task.requirements.length > 2 && (
                      <span className="px-3 py-1 bg-gray-100 text-gray-700 rounded-full text-xs font-medium">
                        +{task.requirements.length - 2} more
                      </span>
                    )}
                  </div>

                  <button
                    onClick={() => {
                      setSelectedTask(task);
                      setCurrentView('task-detail');
                    }}
                    className="w-full py-3 bg-gradient-to-r from-indigo-600 to-purple-600 text-white rounded-xl font-bold hover:shadow-lg transition-all flex items-center justify-center gap-2 group-hover:scale-105"
                  >
                    View Details & Apply
                    <ChevronRight className="w-5 h-5" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    );
  };

  // Task Detail View
  const TaskDetailView = ({ task }) => (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-indigo-50 p-6">
      <div className="max-w-5xl mx-auto">
        <button
          onClick={() => setCurrentView('student-dashboard')}
          className="flex items-center gap-2 text-gray-600 hover:text-gray-900 mb-6 font-medium"
        >
          ← Back to Tasks
        </button>

        <div className="bg-white rounded-2xl shadow-xl border border-indigo-100 overflow-hidden">
          {/* Header */}
          <div className="bg-gradient-to-r from-indigo-600 to-purple-600 p-8 text-white">
            <div className="flex items-start justify-between mb-4">
              <div className="flex items-center gap-4">
                <div className="w-16 h-16 bg-white/20 rounded-2xl flex items-center justify-center text-3xl">
                  {task.companyLogo}
                </div>
                <div>
                  <h1 className="text-3xl font-bold mb-1">{task.title}</h1>
                  <div className="flex items-center gap-3 text-indigo-100">
                    <span>{task.company}</span>
                    <span>•</span>
                    <div className="flex items-center gap-1">
                      <Star className="w-4 h-4 fill-white" />
                      {task.rating}
                    </div>
                    <span>•</span>
                    <span>{task.postedTime}</span>
                  </div>
                </div>
              </div>
              <div className="text-right">
                <div className="text-3xl font-bold mb-1">₹{task.budget.toLocaleString()}</div>
                <div className="text-indigo-100">Budget</div>
              </div>
            </div>
            
            <div className="flex items-center gap-6 text-sm">
              <div className="flex items-center gap-2">
                <Clock className="w-5 h-5" />
                Deadline: {task.deadline}
              </div>
              <div className="flex items-center gap-2">
                <Target className="w-5 h-5" />
                {task.difficulty}
              </div>
              <div className="flex items-center gap-2">
                <Users className="w-5 h-5" />
                {task.applicants} students applied
              </div>
            </div>
          </div>

          {/* Content */}
          <div className="p-8">
            <div className="mb-8">
              <h2 className="text-2xl font-bold text-gray-900 mb-4">Description</h2>
              <p className="text-gray-700 leading-relaxed">{task.description}</p>
            </div>

            <div className="mb-8">
              <h2 className="text-2xl font-bold text-gray-900 mb-4">Requirements</h2>
              <div className="space-y-2">
                {task.requirements.map((req, i) => (
                  <div key={i} className="flex items-center gap-3 text-gray-700">
                    <CheckCircle className="w-5 h-5 text-green-500" />
                    {req}
                  </div>
                ))}
              </div>
            </div>

            <div className="bg-indigo-50 rounded-xl p-6 mb-8">
              <div className="flex items-start gap-3">
                <AlertCircle className="w-6 h-6 text-indigo-600 flex-shrink-0 mt-1" />
                <div>
                  <h3 className="font-bold text-gray-900 mb-2">AI Qualification Required</h3>
                  <p className="text-gray-700 mb-3">
                    To ensure quality, you'll need to pass a quick AI-generated skill test before accessing this task. 
                    The test will cover technical knowledge, time estimation, and problem-solving scenarios.
                  </p>
                  <div className="flex items-center gap-4 text-sm text-gray-600">
                    <div className="flex items-center gap-1">
                      <CheckCircle className="w-4 h-4" />
                      5 questions
                    </div>
                    <div className="flex items-center gap-1">
                      <Clock className="w-4 h-4" />
                      ~5 minutes
                    </div>
                    <div className="flex items-center gap-1">
                      <Target className="w-4 h-4" />
                      70% to pass
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div className="flex gap-4">
              <button
                onClick={() => setCurrentView('qualification-test')}
                className="flex-1 py-4 bg-gradient-to-r from-indigo-600 to-purple-600 text-white rounded-xl font-bold text-lg hover:shadow-2xl transition-all flex items-center justify-center gap-2"
              >
                Take Qualification Test
                <ChevronRight className="w-6 h-6" />
              </button>
              <button className="px-8 py-4 bg-gray-100 text-gray-700 rounded-xl font-medium hover:bg-gray-200 transition-colors">
                Save for Later
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );

  // Company Dashboard
  const CompanyDashboard = () => (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-purple-50">
      <nav className="bg-white border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-gradient-to-br from-indigo-600 to-purple-600 rounded-xl flex items-center justify-center">
                <Zap className="w-6 h-6 text-white" />
              </div>
              <span className="text-xl font-bold text-gray-900">SkillSwap AI</span>
              <span className="px-3 py-1 bg-purple-100 text-purple-700 rounded-full text-sm font-medium ml-2">
                For Companies
              </span>
            </div>
            <div className="flex items-center gap-4">
              <button className="px-6 py-2 bg-gradient-to-r from-indigo-600 to-purple-600 text-white rounded-xl font-bold flex items-center gap-2 hover:shadow-lg transition-all">
                <PlusCircle className="w-5 h-5" />
                Post New Task
              </button>
              <div className="w-10 h-10 bg-gradient-to-br from-purple-400 to-pink-500 rounded-full flex items-center justify-center text-white font-bold">
                TC
              </div>
            </div>
          </div>
        </div>
      </nav>

      <div className="max-w-7xl mx-auto px-6 py-8">
        <div className="grid grid-cols-4 gap-6 mb-8">
          <div className="bg-white rounded-2xl p-6 border border-purple-100 shadow-sm">
            <Briefcase className="w-8 h-8 text-indigo-600 mb-2" />
            <div className="text-3xl font-bold text-gray-900 mb-1">24</div>
            <div className="text-sm text-gray-600">Active Tasks</div>
          </div>
          <div className="bg-white rounded-2xl p-6 border border-purple-100 shadow-sm">
            <Users className="w-8 h-8 text-purple-600 mb-2" />
            <div className="text-3xl font-bold text-gray-900 mb-1">156</div>
            <div className="text-sm text-gray-600">Total Applicants</div>
          </div>
          <div className="bg-white rounded-2xl p-6 border border-purple-100 shadow-sm">
            <CheckCircle className="w-8 h-8 text-green-600 mb-2" />
            <div className="text-3xl font-bold text-gray-900 mb-1">89</div>
            <div className="text-sm text-gray-600">Completed</div>
          </div>
          <div className="bg-gradient-to-br from-indigo-600 to-purple-600 rounded-2xl p-6 text-white shadow-lg">
            <Star className="w-8 h-8 mb-2" />
            <div className="text-3xl font-bold mb-1">4.9</div>
            <div className="text-sm text-indigo-100">Company Rating</div>
          </div>
        </div>

        <div className="bg-white rounded-2xl p-8 border border-purple-100 shadow-sm">
          <h2 className="text-2xl font-bold text-gray-900 mb-6">Your Posted Tasks</h2>
          <div className="space-y-4">
            {MOCK_TASKS.slice(0, 3).map((task) => (
              <div key={task.id} className="border border-gray-200 rounded-xl p-6 hover:border-indigo-300 transition-all">
                <div className="flex items-center justify-between">
                  <div className="flex-1">
                    <h3 className="text-lg font-bold text-gray-900 mb-2">{task.title}</h3>
                    <div className="flex items-center gap-4 text-sm text-gray-600">
                      <span className="flex items-center gap-1">
                        <Users className="w-4 h-4" />
                        {task.applicants} applicants
                      </span>
                      <span className="flex items-center gap-1">
                        <DollarSign className="w-4 h-4" />
                        ₹{task.budget.toLocaleString()}
                      </span>
                      <span className="flex items-center gap-1">
                        <Clock className="w-4 h-4" />
                        {task.deadline} left
                      </span>
                    </div>
                  </div>
                  <div className="flex items-center gap-3">
                    <button className="px-4 py-2 bg-indigo-100 text-indigo-700 rounded-lg font-medium hover:bg-indigo-200 transition-colors">
                      View Applicants
                    </button>
                    <button className="p-2 text-gray-400 hover:text-gray-600">
                      <Edit className="w-5 h-5" />
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );

  // Render based on current view
  if (currentView === 'landing') {
    return <LandingPage />;
  }

  if (currentView === 'verification') {
    return <VerificationFlow onComplete={() => {
      setIsVerified(true);
      setCurrentView('student-dashboard');
    }} />;
  }

  if (currentView === 'student-dashboard' && isVerified) {
    return <StudentDashboard />;
  }

  if (currentView === 'company-dashboard') {
    return <CompanyDashboard />;
  }

  if (currentView === 'task-detail' && selectedTask) {
    return <TaskDetailView task={selectedTask} />;
  }

  if (currentView === 'qualification-test' && selectedTask) {
    return (
      <AIQualificationTest
        task={selectedTask}
        onPass={(score) => {
          alert(`Congratulations! You scored ${score.toFixed(0)}%. You can now access and work on this task!`);
          setCurrentView('student-dashboard');
        }}
        onFail={(score) => {
          alert(`You scored ${score.toFixed(0)}%. Try again in 24 hours or take our recommended courses.`);
          setCurrentView('student-dashboard');
        }}
      />
    );
  }

  return <LandingPage />;
};

export default SkillSwapAI;