import React, { useState, useRef, useEffect } from 'react';
import { motion } from 'framer-motion';
import { 
  Send, 
  Bot, 
  User, 
  Mic, 
  Image, 
  FileText, 
  Clock,
  Heart,
  AlertTriangle,
  Lightbulb
} from 'lucide-react';

interface Message {
  id: string;
  type: 'user' | 'assistant';
  content: string;
  timestamp: Date;
  suggestions?: string[];
}

const AIAssistantPage = () => {
  const [messages, setMessages] = useState<Message[]>([
    {
      id: '1',
      type: 'assistant',
      content: "Hi! I'm your AI health assistant. I can help you with medication tracking, drug interactions, dosage guidance, and answer your health-related questions. How can I assist you today?",
      timestamp: new Date(),
      suggestions: [
        "Track my medications",
        "Check drug interactions",
        "Set medication reminders",
        "Find medicines in store"
      ]
    }
  ]);
  const [inputMessage, setInputMessage] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const [userType, setUserType] = useState<'patient' | 'store-owner'>('patient');
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const quickSuggestions = {
    patient: [
      "What medications should I take for a headache?",
      "Can I take aspirin with my blood pressure medication?",
      "How do I set up medication reminders?",
      "What are the side effects of ibuprofen?"
    ],
    'store-owner': [
      "How can I manage my inventory better?",
      "What are the most common customer questions?",
      "How do I handle prescription verification?",
      "What medications are in high demand?"
    ]
  };

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const handleSendMessage = async (content: string) => {
    if (!content.trim()) return;

    const userMessage: Message = {
      id: Date.now().toString(),
      type: 'user',
      content,
      timestamp: new Date()
    };

    setMessages(prev => [...prev, userMessage]);
    setInputMessage('');
    setIsTyping(true);

    // Simulate AI response
    setTimeout(() => {
      const aiResponse = generateAIResponse(content, userType);
      const assistantMessage: Message = {
        id: (Date.now() + 1).toString(),
        type: 'assistant',
        content: aiResponse.content,
        timestamp: new Date(),
        suggestions: aiResponse.suggestions
      };

      setMessages(prev => [...prev, assistantMessage]);
      setIsTyping(false);
    }, 1500);
  };

  const generateAIResponse = (userInput: string, type: 'patient' | 'store-owner') => {
    const input = userInput.toLowerCase();

    if (type === 'patient') {
      if (input.includes('headache') || input.includes('pain')) {
        return {
          content: "For headaches, you can consider over-the-counter pain relievers like acetaminophen (Tylenol) or ibuprofen (Advil). The typical adult dose for acetaminophen is 500-1000mg every 4-6 hours (not exceeding 4000mg/day). For ibuprofen, it's 200-400mg every 4-6 hours. Always check with your healthcare provider if you have other medical conditions or take other medications.",
          suggestions: ["Check drug interactions", "Set medication reminder", "Find in store"]
        };
      } else if (input.includes('interaction') || input.includes('together')) {
        return {
          content: "Drug interactions can be serious. I can help check common interactions, but always consult your pharmacist or doctor for personalized advice. What specific medications are you asking about?",
          suggestions: ["Check aspirin interactions", "Blood pressure medication info", "Upload prescription"]
        };
      } else if (input.includes('reminder') || input.includes('track')) {
        return {
          content: "I can help you set up medication reminders! Go to the Medicine Tracker page to add your medications with custom schedules. You'll receive notifications for each dose. Would you like me to guide you through adding a medication?",
          suggestions: ["Add new medication", "View my medications", "Set daily reminders"]
        };
      } else if (input.includes('side effect')) {
        return {
          content: "Side effects vary by medication. Common side effects of ibuprofen include stomach upset, nausea, and dizziness. Serious side effects can include stomach bleeding or kidney problems with long-term use. Always read medication labels and consult healthcare providers about concerns.",
          suggestions: ["Learn about acetaminophen", "Check contraindications", "Find alternative medicines"]
        };
      }
    } else {
      if (input.includes('inventory') || input.includes('stock')) {
        return {
          content: "For better inventory management: 1) Track sales patterns to predict demand, 2) Set up automated reorder points, 3) Monitor expiration dates regularly, 4) Use ABC analysis to prioritize high-value items, 5) Implement a first-in-first-out system.",
          suggestions: ["View popular medicines", "Check expiring stock", "Set reorder alerts"]
        };
      } else if (input.includes('customer') || input.includes('question')) {
        return {
          content: "Common customer questions include: medication substitutions, side effects, dosage instructions, drug interactions, and insurance coverage. Having quick reference guides and maintaining updated product information helps provide fast, accurate responses.",
          suggestions: ["Create FAQ template", "Update product info", "Train staff responses"]
        };
      } else if (input.includes('prescription') || input.includes('verification')) {
        return {
          content: "Prescription verification involves: 1) Checking prescriber credentials, 2) Verifying patient information, 3) Confirming medication details and quantities, 4) Looking for potential drug interactions, 5) Ensuring appropriate dosing. Always follow your local pharmacy regulations.",
          suggestions: ["View verification checklist", "Check prescriber database", "Update verification process"]
        };
      }
    }

    // Default response
    return {
      content: "I understand you're asking about healthcare and medication management. Could you provide more specific details so I can give you better assistance? I'm here to help with medication tracking, drug information, health guidance, and store management.",
      suggestions: ["Ask about specific medication", "Get dosage guidance", "Check interactions", "Store management tips"]
    };
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-green-50 py-8">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-center mb-8"
        >
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            AI Health Assistant
          </h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Get personalized medication guidance, health insights, and smart recommendations from our AI assistant
          </p>
        </motion.div>

        {/* User Type Toggle */}
        <div className="bg-white rounded-2xl shadow-lg p-6 mb-6">
          <div className="flex items-center justify-center space-x-4">
            <span className="text-gray-700 font-medium">I am a:</span>
            <div className="flex bg-gray-100 rounded-xl p-1">
              <button
                onClick={() => setUserType('patient')}
                className={`px-4 py-2 rounded-lg font-medium transition-all ${
                  userType === 'patient'
                    ? 'bg-blue-600 text-white'
                    : 'text-gray-700 hover:bg-gray-200'
                }`}
              >
                Patient
              </button>
              <button
                onClick={() => setUserType('store-owner')}
                className={`px-4 py-2 rounded-lg font-medium transition-all ${
                  userType === 'store-owner'
                    ? 'bg-blue-600 text-white'
                    : 'text-gray-700 hover:bg-gray-200'
                }`}
              >
                Store Owner
              </button>
            </div>
          </div>
        </div>

        {/* Chat Container */}
        <div className="bg-white rounded-2xl shadow-lg overflow-hidden">
          {/* Chat Messages */}
          <div className="h-96 overflow-y-auto p-6 space-y-4">
            {messages.map((message) => (
              <motion.div
                key={message.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5 }}
                className={`flex ${message.type === 'user' ? 'justify-end' : 'justify-start'}`}
              >
                <div className={`flex items-start space-x-3 max-w-xs lg:max-w-md ${
                  message.type === 'user' ? 'flex-row-reverse space-x-reverse' : ''
                }`}>
                  <div className={`w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 ${
                    message.type === 'user' 
                      ? 'bg-blue-600 text-white' 
                      : 'bg-gradient-to-br from-green-400 to-blue-500 text-white'
                  }`}>
                    {message.type === 'user' ? <User className="w-4 h-4" /> : <Bot className="w-4 h-4" />}
                  </div>
                  
                  <div className={`rounded-2xl px-4 py-3 ${
                    message.type === 'user'
                      ? 'bg-blue-600 text-white'
                      : 'bg-gray-100 text-gray-900'
                  }`}>
                    <p className="text-sm leading-relaxed">{message.content}</p>
                    <p className="text-xs opacity-70 mt-2">
                      {message.timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                    </p>
                    
                    {message.suggestions && message.suggestions.length > 0 && (
                      <div className="mt-3 space-y-2">
                        {message.suggestions.map((suggestion, index) => (
                          <button
                            key={index}
                            onClick={() => handleSendMessage(suggestion)}
                            className="block w-full text-left text-xs bg-white/20 hover:bg-white/30 rounded-lg px-3 py-2 transition-colors"
                          >
                            {suggestion}
                          </button>
                        ))}
                      </div>
                    )}
                  </div>
                </div>
              </motion.div>
            ))}
            
            {isTyping && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="flex justify-start"
              >
                <div className="flex items-start space-x-3">
                  <div className="w-8 h-8 bg-gradient-to-br from-green-400 to-blue-500 text-white rounded-full flex items-center justify-center">
                    <Bot className="w-4 h-4" />
                  </div>
                  <div className="bg-gray-100 rounded-2xl px-4 py-3">
                    <div className="flex space-x-1">
                      <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce"></div>
                      <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '0.1s' }}></div>
                      <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '0.2s' }}></div>
                    </div>
                  </div>
                </div>
              </motion.div>
            )}
            <div ref={messagesEndRef} />
          </div>

          {/* Quick Suggestions */}
          <div className="border-t border-gray-200 p-4">
            <div className="flex flex-wrap gap-2 mb-4">
              {quickSuggestions[userType].map((suggestion, index) => (
                <motion.button
                  key={index}
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={() => handleSendMessage(suggestion)}
                  className="bg-gray-100 hover:bg-gray-200 text-gray-700 text-sm px-3 py-2 rounded-full transition-colors flex items-center space-x-2"
                >
                  {index === 0 && <Heart className="w-3 h-3" />}
                  {index === 1 && <AlertTriangle className="w-3 h-3" />}
                  {index === 2 && <Clock className="w-3 h-3" />}
                  {index === 3 && <Lightbulb className="w-3 h-3" />}
                  <span>{suggestion}</span>
                </motion.button>
              ))}
            </div>

            {/* Input Area */}
            <div className="flex items-center space-x-4">
              <div className="flex-1 relative">
                <input
                  type="text"
                  value={inputMessage}
                  onChange={(e) => setInputMessage(e.target.value)}
                  onKeyPress={(e) => e.key === 'Enter' && handleSendMessage(inputMessage)}
                  placeholder="Type your health question here..."
                  className="w-full px-4 py-3 pr-12 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                />
                <div className="absolute right-3 top-1/2 transform -translate-y-1/2 flex space-x-2">
                  <button className="text-gray-400 hover:text-blue-600 transition-colors">
                    <Mic className="w-5 h-5" />
                  </button>
                  <button className="text-gray-400 hover:text-blue-600 transition-colors">
                    <Image className="w-5 h-5" />
                  </button>
                </div>
              </div>
              
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => handleSendMessage(inputMessage)}
                disabled={!inputMessage.trim() || isTyping}
                className="bg-gradient-to-r from-blue-600 to-green-600 text-white p-3 rounded-xl hover:shadow-lg transition-all disabled:opacity-50 disabled:cursor-not-allowed"
              >
                <Send className="w-5 h-5" />
              </motion.button>
            </div>
          </div>
        </div>

        {/* Features */}
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-8"
        >
          <div className="bg-white rounded-2xl shadow-lg p-6 text-center">
            <div className="w-12 h-12 bg-blue-100 rounded-xl flex items-center justify-center mx-auto mb-4">
              <Heart className="w-6 h-6 text-blue-600" />
            </div>
            <h3 className="text-lg font-semibold text-gray-900 mb-2">Health Guidance</h3>
            <p className="text-gray-600 text-sm">Get personalized health advice and medication recommendations</p>
          </div>
          
          <div className="bg-white rounded-2xl shadow-lg p-6 text-center">
            <div className="w-12 h-12 bg-green-100 rounded-xl flex items-center justify-center mx-auto mb-4">
              <AlertTriangle className="w-6 h-6 text-green-600" />
            </div>
            <h3 className="text-lg font-semibold text-gray-900 mb-2">Drug Interactions</h3>
            <p className="text-gray-600 text-sm">Check potential interactions between your medications</p>
          </div>
          
          <div className="bg-white rounded-2xl shadow-lg p-6 text-center">
            <div className="w-12 h-12 bg-purple-100 rounded-xl flex items-center justify-center mx-auto mb-4">
              <Bot className="w-6 h-6 text-purple-600" />
            </div>
            <h3 className="text-lg font-semibold text-gray-900 mb-2">24/7 Support</h3>
            <p className="text-gray-600 text-sm">Always available AI assistant for your healthcare needs</p>
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default AIAssistantPage;