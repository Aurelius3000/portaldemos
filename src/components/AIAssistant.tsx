import { useState, useEffect } from 'react';
import { Sparkles, ChevronRight, ChevronLeft, Mic, AudioLines } from 'lucide-react';
import { motion } from 'motion/react';
import { Card, CardContent } from './ui/card';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Badge } from './ui/badge';
import { ScrollArea } from './ui/scroll-area';
import { useAIAssistant, sectionSuggestions } from './AIAssistantContext';

interface AIMessage {
  role: 'user' | 'assistant';
  content: string;
  timestamp: string;
}

export function AIAssistant() {
  const { isPanelCollapsed, setIsPanelCollapsed, activePrompt, setActivePrompt, activeSection } = useAIAssistant();
  const [input, setInput] = useState('');
  const [messages, setMessages] = useState<AIMessage[]>([
    {
      role: 'assistant',
      content: 'Hi! I\'m your D-Tools AI Assistant. I can help you with project updates, payments, scheduling, or answer any questions about your smart home system.',
      timestamp: 'Just now'
    }
  ]);

  // Get contextual suggestions based on active section
  const contextualSuggestions = sectionSuggestions[activeSection] || sectionSuggestions.home;

  // Handle when a prompt is triggered from outside
  useEffect(() => {
    if (activePrompt) {
      setInput(activePrompt);
      setTimeout(() => {
        handleSend();
        setActivePrompt('');
      }, 100);
    }
  }, [activePrompt]);

  const handleSend = () => {
    if (!input.trim()) return;

    // Add user message
    const userMessage: AIMessage = {
      role: 'user',
      content: input,
      timestamp: 'Just now'
    };

    // Simulate AI response
    const aiMessage: AIMessage = {
      role: 'assistant',
      content: getAIResponse(input),
      timestamp: 'Just now'
    };

    setMessages([...messages, userMessage, aiMessage]);
    setInput('');
  };

  const getAIResponse = (query: string): string => {
    const lowerQuery = query.toLowerCase();
    
    if (lowerQuery.includes('status') || lowerQuery.includes('progress')) {
      return 'Your Lakeview Residence project is 68% complete. Pre-wire and rough-in are done. Next up is lighting controller setup on Dec 3-5. Estimated completion is Dec 15.';
    }
    if (lowerQuery.includes('payment')) {
      return 'You\'ve paid $68,500 of the $85,000 total. The next payment of $16,500 is due at project completion (estimated Dec 15).';
    }
    if (lowerQuery.includes('lighting')) {
      return 'The lighting upgrade changes from 6 recessed lights to 8 LED strips with Lutron scene control. This adds $1,850 but provides better ambiance and flexibility.';
    }
    if (lowerQuery.includes('warranty')) {
      return 'You have active warranties on all installed equipment. Most components have 2-year parts and labor coverage. Your AVR warranty expires in 3 months - would you like upgrade options?';
    }
    
    return 'I can help you with that! Could you provide more details, or would you like me to connect you with Sarah, your project manager?';
  };

  const handlePromptClick = (prompt: string) => {
    setInput(prompt);
    setTimeout(() => handleSend(), 100);
  };

  return (
    <motion.div
      initial={false}
      animate={{ 
        width: isPanelCollapsed ? '48px' : '380px'
      }}
      transition={{ duration: 0.3, ease: 'easeInOut' }}
      className="h-screen border-l border-neutral-200 bg-white flex flex-col relative overflow-hidden"
    >
      {/* Collapse/Expand Toggle */}
      <Button
        variant="ghost"
        size="icon"
        onClick={() => setIsPanelCollapsed(!isPanelCollapsed)}
        className="absolute left-0 top-4 -translate-x-1/2 z-10 w-6 h-6 rounded-full bg-white border border-neutral-200 shadow-sm hover:bg-neutral-50"
      >
        {isPanelCollapsed ? (
          <ChevronLeft className="w-3 h-3" />
        ) : (
          <ChevronRight className="w-3 h-3" />
        )}
      </Button>

      {isPanelCollapsed ? (
        // Collapsed state - just show icon
        <div className="flex flex-col items-center pt-16 gap-4">
          <div className="w-10 h-10 rounded-full bg-blue-600 flex items-center justify-center">
            <Sparkles className="w-5 h-5 text-white" />
          </div>
          <div className="w-2 h-2 rounded-full bg-green-500"></div>
        </div>
      ) : (
        // Expanded state - full panel
        <>
          {/* Header */}
          <div className="border-b border-neutral-200 p-4 flex-shrink-0">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-blue-600 flex items-center justify-center">
                <Sparkles className="w-5 h-5 text-white" />
              </div>
              <div>
                <h3 className="text-sm">D-Tools Assist</h3>
                <div className="flex items-center gap-2 mt-0.5">
                  <div className="w-2 h-2 rounded-full bg-green-500"></div>
                  <span className="text-xs text-neutral-600">Always available</span>
                </div>
              </div>
            </div>
          </div>

          {/* Suggested Prompts */}
          <div className="p-4 border-b border-neutral-200 flex-shrink-0">
            <p className="text-xs text-neutral-600 mb-3">Try asking:</p>
            <div className="flex flex-col gap-2">
              {contextualSuggestions.slice(0, 3).map((prompt, idx) => (
                <Button
                  key={idx}
                  variant="outline"
                  onClick={() => handlePromptClick(prompt)}
                  className="text-xs h-auto py-2 px-3 justify-start text-left whitespace-normal"
                >
                  <Sparkles className="w-3 h-3 mr-2 flex-shrink-0 text-blue-600" />
                  <span className="flex-1">{prompt}</span>
                </Button>
              ))}
            </div>
          </div>

          {/* Chat Messages - This should always be visible */}
          <div className="flex-1 overflow-hidden flex flex-col min-h-0">
            <ScrollArea className="flex-1">
              <div className="p-4 space-y-4">
                {messages.map((message, idx) => (
                  <div
                    key={idx}
                    className={`flex ${message.role === 'user' ? 'justify-end' : 'justify-start'}`}
                  >
                    <div
                      className={`max-w-[90%] rounded-lg p-3 ${
                        message.role === 'user'
                          ? 'bg-blue-600 text-white'
                          : 'bg-blue-50 text-neutral-900 border border-blue-200'
                      }`}
                    >
                      {message.role === 'assistant' && (
                        <div className="flex items-center gap-2 mb-1">
                          <Badge variant="outline" className="bg-blue-100 border-blue-300 text-blue-700 text-xs">
                            AI
                          </Badge>
                        </div>
                      )}
                      <p className="text-sm">{message.content}</p>
                      <p className={`text-xs mt-1 ${
                        message.role === 'user' ? 'text-blue-100' : 'text-neutral-500'
                      }`}>
                        {message.timestamp}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </ScrollArea>
          </div>

          {/* Input - Always visible at bottom */}
          <div className="p-4 border-t border-neutral-200 flex-shrink-0 bg-white">
            <div className="relative">
              <Input
                placeholder="Ask anything..."
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && handleSend()}
                className="flex-1 rounded-full pr-20"
              />
              <div className="absolute right-2 top-1/2 -translate-y-1/2 flex items-center gap-1">
                <Button variant="ghost" size="icon" className="h-7 w-7 rounded-full hover:bg-neutral-100">
                  <Mic className="w-3.5 h-3.5 text-neutral-600" />
                </Button>
                <Button variant="ghost" size="icon" className="h-7 w-7 rounded-full hover:bg-neutral-100">
                  <AudioLines className="w-3.5 h-3.5 text-neutral-600" />
                </Button>
              </div>
            </div>
            <p className="text-xs text-neutral-500 mt-2">
              ✳️ AI-powered • Always sourced
            </p>
          </div>
        </>
      )}
    </motion.div>
  );
}
