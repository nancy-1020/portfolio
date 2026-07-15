import React, { useState, useEffect, useRef } from 'react';
import { useThemeStore } from '../store/themeStore';
import { MessageSquare, X, Send, User } from 'lucide-react';

const RESPONSE_KNOWLEDGE = [
  {
    keys: ['spring', 'boot', 'java', 'hibernate', 'jpa'],
    answer: "Nancy is highly proficient in Java and Spring Boot. She built the Food Delivery Platform utilizing Spring Security JWT, Hibernate, JPA, and Razorpay. She also developed the backend for the AI Email Writing Assistant using Spring Boot REST APIs."
  },
  {
    keys: ['django', 'python', 'drf', 'framework'],
    answer: "Nancy works with Python and Django REST Framework. She built a Real-Time Chat & Room Management System that handles chat room routing, JWT session auth, and profile media attachments, complying fully with PEP 8 standards."
  },
  {
    keys: ['email', 'writing', 'assistant', 'gmail', 'extension', 'gemini'],
    answer: "Nancy's AI Email Writing Assistant integrates Gmail with a Chrome extension, letting users generate context-aware replies in one click. The backend is built in Spring Boot and processes requests using the Gemini API, offering multiple tones like Professional, Casual, and Friendly."
  },
  {
    keys: ['food', 'delivery', 'order', 'razorpay', 'cart'],
    answer: "Nancy developed a Food Delivery Application Demo with a Java Spring Boot backend. It exposes 15+ REST APIs handling user authentication (via JWT and Spring Security), cart states, orders, reviews, and secure transactions via Razorpay. It is deployed on AWS EC2/S3."
  },
  {
    keys: ['chat', 'room', 'messaging', 'sqlite'],
    answer: "Nancy built a Real-Time Chat & Room Management System using Django and Python. It features secure user signup, group chat room operations, and avatar image uploads stored in SQLite database configurations."
  },
  {
    keys: ['internship', 'phoenix', 'work', 'experience', 'intern'],
    answer: "Nancy worked as a Software Development Engineer (SDE) Intern at Phoenix TechConsulting Pvt. Ltd. (Jun 2025 - Jul 2025). She built and tested Spring Boot and Django REST APIs, configured MySQL integrations, and resolved critical backend bugs in Git environments."
  },
  {
    keys: ['hackathon', 'award', 'devolympus', 'win', 'mih', 'yukti'],
    answer: "Nancy has won several awards: 1st Place at DevOlympus@DCE Hackathon (2025), Top 10 at MIH 3.0 Hackathon (2025), and shortlisted for the Yukti Innovation Challenge (2025). She is also a PR & Graphic Member at GDG DCE."
  },
  {
    keys: ['education', 'college', 'btech', 'cgpa', 'school', 'marks', 'dronacharya'],
    answer: "Nancy is pursuing a B.Tech in Computer Science Engineering (2023 - 2027) at Dronacharya College of Engineering, currently holding a CGPA of 7.7. She completed Class XII (Science) with 75% and Class X with 100%."
  },
  {
    keys: ['leetcode', 'dsa', 'problem', 'algorithm', 'data structure', 'oop', 'cs'],
    answer: "Nancy has solved 250+ LeetCode problems. Her core CS fundamentals include Data Structures & Algorithms, Object-Oriented Programming (OOP), DBMS, Operating Systems, and Computer Networks."
  },
  {
    keys: ['aws', 'docker', 'cloud', 'ec2', 's3', 'railway'],
    answer: "For cloud & infrastructure, Nancy uses AWS (EC2 instances for hosting and S3 for media storage), containerizes backends using Docker, and deploys services on Railway."
  },
  {
    keys: ['tool', 'git', 'github', 'maven', 'postman', 'scrum', 'agile'],
    answer: "Nancy is proficient in developer tools including Git, GitHub, Maven for Java dependency builds, and Postman for API testing. She operates within Agile and Scrum development workflows."
  },
  {
    keys: ['contact', 'email', 'phone', 'reach', 'address', 'linkedin', 'github'],
    answer: "You can reach Nancy at nancyparmar1006@gmail.com or call her at +91 83073 89802. Her profiles are: GitHub (github.com/nancy-1020), LinkedIn (linkedin.com/in/nancyparmar10), and LeetCode (leetcode.com/u/nanc1020/)."
  }
];

const CHIPS = [
  "Tell me about your Spring Boot work",
  "What hackathons did you win?",
  "How do I contact you?"
];

export default function AIAssistant() {
  const { isAiChatOpen, setAiChatOpen } = useThemeStore();
  const [messages, setMessages] = useState([
    { text: "Hi! I am Nancy's AI Assistant. Ask me anything about her skills, projects, or work history.", isUser: false }
  ]);
  const [input, setInput] = useState('');
  const [typing, setTyping] = useState(false);
  const scrollRef = useRef(null);

  useEffect(() => {
    scrollRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, typing]);

  const handleQuery = (queryText) => {
    if (!queryText.trim()) return;

    // Add user message
    setMessages((prev) => [...prev, { text: queryText, isUser: true }]);
    setInput('');
    setTyping(true);

    // AI thinking delay
    setTimeout(() => {
      let matchedAnswer = "I couldn't find a direct answer to that query. Try asking about Spring Boot, Django, AWS, LeetCode details, or Hackathons!";
      
      const queryLower = queryText.toLowerCase();
      
      for (const entry of RESPONSE_KNOWLEDGE) {
        if (entry.keys.some(key => queryLower.includes(key))) {
          matchedAnswer = entry.answer;
          break;
        }
      }

      setMessages((prev) => [...prev, { text: matchedAnswer, isUser: false }]);
      setTyping(false);
    }, 900);
  };

  const handleKeyPress = (e) => {
    if (e.key === 'Enter') {
      handleQuery(input);
    }
  };

  return (
    <div className="fixed bottom-6 right-6 z-50 font-sans">
      {/* Floating Toggle Button */}
      {!isAiChatOpen && (
        <button
          onClick={() => setAiChatOpen(true)}
          className="flex items-center space-x-2 px-4 py-3 rounded-full bg-accent text-white shadow-glow hover:opacity-90 transition-all duration-200"
          title="Ask AI Assistant"
        >
          <MessageSquare className="w-5 h-5 animate-pulse" />
          <span className="text-xs font-semibold tracking-wide">Ask Assistant</span>
        </button>
      )}

      {/* Chat Box Drawer */}
      {isAiChatOpen && (
        <div className="w-[330px] sm:w-[360px] h-[480px] rounded-2xl glass-panel bg-primary border-border shadow-2xl flex flex-col overflow-hidden animate-fade-in">
          
          {/* Header */}
          <div className="flex items-center justify-between p-4 border-b border-border bg-primary-card/50">
            <div className="flex items-center space-x-2">
              <div className="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-pulse"></div>
              <span className="text-sm font-bold text-text">Nancy AI Assistant</span>
            </div>
            <button 
              onClick={() => setAiChatOpen(false)}
              className="p-1 rounded-lg hover:bg-primary-card text-text-secondary hover:text-text transition-colors"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          {/* Conversation history */}
          <div className="flex-1 overflow-y-auto p-4 space-y-4">
            {messages.map((m, idx) => (
              <div 
                key={idx} 
                className={`flex items-start space-x-2.5 ${m.isUser ? 'flex-row-reverse space-x-reverse' : ''}`}
              >
                {!m.isUser && (
                  <div className="w-6 h-6 rounded-full bg-accent/15 border border-accent/25 flex items-center justify-center text-[10px] font-mono text-accent shrink-0">
                    AI
                  </div>
                )}
                <div className={`p-3 rounded-2xl text-xs max-w-[80%] leading-relaxed ${
                  m.isUser 
                    ? 'bg-accent text-white rounded-tr-none' 
                    : 'bg-primary-card text-text-secondary rounded-tl-none border border-border/50'
                }`}>
                  {m.text}
                </div>
              </div>
            ))}
            
            {/* Loading typing indicator */}
            {typing && (
              <div className="flex items-center space-x-2">
                <div className="w-6 h-6 rounded-full bg-accent/15 flex items-center justify-center text-[10px] font-mono text-accent shrink-0">
                  AI
                </div>
                <div className="bg-primary-card p-3 rounded-2xl rounded-tl-none border border-border/50 flex space-x-1 items-center">
                  <span className="w-1.5 h-1.5 rounded-full bg-accent animate-bounce"></span>
                  <span className="w-1.5 h-1.5 rounded-full bg-accent animate-bounce delay-100"></span>
                  <span className="w-1.5 h-1.5 rounded-full bg-accent animate-bounce delay-200"></span>
                </div>
              </div>
            )}
            <div ref={scrollRef} />
          </div>

          {/* Prompt chips suggestions */}
          {messages.length === 1 && (
            <div className="px-4 py-2 flex flex-col space-y-1.5 bg-primary-card/20 border-t border-border/40">
              <span className="text-[9px] font-mono text-text-muted uppercase tracking-wider">Quick Suggestions:</span>
              <div className="flex flex-col gap-1">
                {CHIPS.map((chip) => (
                  <button
                    key={chip}
                    onClick={() => handleQuery(chip)}
                    className="text-[10px] font-sans font-medium text-left px-2.5 py-1.5 rounded-lg border border-border hover:border-accent hover:text-accent bg-primary-card/50 transition-all duration-150"
                  >
                    {chip}
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Text Input area */}
          <div className="p-3 border-t border-border bg-primary-card/40 flex items-center space-x-2">
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={handleKeyPress}
              placeholder="Ask about Spring Boot, Django..."
              className="flex-1 bg-transparent border-none outline-none text-xs text-text placeholder-text-muted font-sans"
            />
            <button 
              onClick={() => handleQuery(input)}
              className="p-1.5 rounded-lg bg-accent text-white shadow-glow hover:opacity-90 transition-all shrink-0"
              aria-label="Send message"
            >
              <Send className="w-3.5 h-3.5" />
            </button>
          </div>

        </div>
      )}
    </div>
  );
}
