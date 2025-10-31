import { useState, useEffect, useRef } from 'react';
import { Sparkles, X, MessageCircle, Mic, FileText, Calendar, HelpCircle, FileSearch, Zap } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { Button } from './ui/button';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Badge } from './ui/badge';
import { Input } from './ui/input';
import { ScrollArea } from './ui/scroll-area';

interface AssistAction {
  icon: React.ElementType;
  label: string;
  description: string;
}

interface FloatingAssistProps {
  section: string;
}

// Context-aware actions for each section
const sectionActions: Record<string, AssistAction[]> = {
  home: [
    { icon: Zap, label: "What's next?", description: "Get your next recommended action" },
    { icon: FileText, label: "Why this payment?", description: "Understand payment schedule" },
    { icon: Calendar, label: "View full timeline", description: "See project phases" },
  ],
  approvals: [
    { icon: FileText, label: "Compare to previous", description: "Show differences from last version" },
    { icon: Zap, label: "Explain trade-offs", description: "Understand upgrade benefits" },
    { icon: MessageCircle, label: "Request change order", description: "Modify the proposal" },
  ],
  schedule: [
    { icon: Calendar, label: "Find earlier slot", description: "Search for sooner dates" },
    { icon: MessageCircle, label: "Add visitor note", description: "Special instructions for crew" },
    { icon: FileText, label: "View prep checklist", description: "What to prepare before visit" },
  ],
  help: [
    { icon: Zap, label: "Run remote reboot", description: "Restart device remotely" },
    { icon: FileText, label: "Attach video", description: "Show the issue visually" },
    { icon: MessageCircle, label: "Escalate", description: "Get urgent assistance" },
  ],
  documents: [
    { icon: FileSearch, label: "Find rack diagram", description: "Locate equipment layout" },
    { icon: FileText, label: "Share warranty info", description: "Export warranty details" },
    { icon: Zap, label: "Search by room", description: "Filter documents by location" },
  ],
  assets: [
    { icon: Zap, label: "Extend warranty", description: "Renew expiring coverage" },
    { icon: MessageCircle, label: "Request upgrade", description: "Explore replacement options" },
    { icon: FileText, label: "View full inventory", description: "See all equipment" },
  ],
  activity: [
    { icon: FileSearch, label: "Filter by type", description: "Show specific activities" },
    { icon: FileText, label: "Download summary", description: "Export activity report" },
    { icon: Zap, label: "What changed today?", description: "Today's updates" },
  ],
};

interface Message {
  role: 'user' | 'assistant';
  content: string;
  timestamp: string;
}

export function FloatingAssist({ section }: FloatingAssistProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([
    {
      role: 'assistant',
      content: `Hi! I'm D-Tools Assist. I can help you with ${section}-related questions or actions. What would you like to do?`,
      timestamp: 'Just now'
    }
  ]);
  const [input, setInput] = useState('');
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const actions = sectionActions[section] || sectionActions.home;

  // Auto-scroll to bottom when new messages arrive
  useEffect(() => {
    if (messagesEndRef.current) {
      messagesEndRef.current.scrollIntoView({ behavior: 'smooth' });
    }
  }, [messages]);

  const handleActionClick = (action: AssistAction) => {
    const userMessage: Message = {
      role: 'user',
      content: action.label,
      timestamp: 'Just now'
    };
    
    const aiResponse: Message = {
      role: 'assistant',
      content: getActionResponse(action.label),
      timestamp: 'Just now'
    };

    setMessages([...messages, userMessage, aiResponse]);
  };

  const getActionResponse = (action: string): string => {
    const responses: Record<string, string> = {
      "What's next?": "Your next step is to approve the lighting change order. This will unlock the next phase of installation scheduled for Dec 3-5.",
      "Compare to previous": "Proposal v3 adds 2 LED strips and Lutron scene control vs. v2. The main changes are in the living room lighting (+$1,850) and enhanced automation capabilities.",
      "Find earlier slot": "I found 3 earlier slots: Nov 30 at 2pm, Dec 1 at 9am, or Dec 2 at 1pm. Would you like to book one of these?",
      "Run remote reboot": "I can restart your network equipment remotely. This requires your consent for a 24-hour remote access window. Proceed?",
      "Find rack diagram": "Here's your equipment rack diagram (PDF). It shows all installed components in the media closet with connection details.",
      "Extend warranty": "Your AVR warranty expires in 3 months. I can offer a 3-year extended plan for $299 or 5-year for $449. Interested?",
      "What changed today?": "Today: Pre-wire inspection passed, Sarah uploaded 12 installation photos, and your next payment schedule was confirmed.",
    };
    
    return responses[action] || "I'll help you with that. Let me gather the relevant information...";
  };

  const handleSend = () => {
    if (!input.trim()) return;

    const userMessage: Message = {
      role: 'user',
      content: input,
      timestamp: 'Just now'
    };

    const aiMessage: Message = {
      role: 'assistant',
      content: 'I can help you with that! Could you provide more details, or would you like me to connect you with your project manager?',
      timestamp: 'Just now'
    };

    setMessages([...messages, userMessage, aiMessage]);
    setInput('');
  };

  return (
    <>
      {/* Floating Assist Button */}
      <AnimatePresence>
        {!isOpen && (
          <motion.div
            initial={{ scale: 0, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0, opacity: 0 }}
            className="fixed bottom-6 right-6 z-50"
          >
            <Button
              onClick={() => setIsOpen(true)}
              className="h-14 w-14 rounded-full shadow-lg bg-blue-600 hover:bg-blue-700 relative"
            >
              <Sparkles className="w-6 h-6 text-white" />
              <div className="absolute -top-1 -right-1 w-4 h-4 bg-green-500 rounded-full border-2 border-white"></div>
            </Button>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Assist Panel */}
      <AnimatePresence>
        {isOpen && (
          <>
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsOpen(false)}
              className="fixed inset-0 bg-black/20 z-40 md:hidden"
            />

            {/* Panel */}
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              transition={{ type: 'spring', damping: 25, stiffness: 300 }}
              className="fixed bottom-24 right-6 w-96 z-50 shadow-2xl"
            >
              <Card className="shadow-2xl border-2 border-blue-200 overflow-hidden h-[780px] max-h-[calc(100vh-6rem)] flex flex-col">
                {/* Header */}
                <CardHeader className="border-b border-neutral-200 bg-gradient-to-r from-blue-50 to-white flex-shrink-0">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-full bg-blue-600 flex items-center justify-center">
                        <Sparkles className="w-5 h-5 text-white" />
                      </div>
                      <div>
                        <CardTitle className="text-base">D-Tools Assist</CardTitle>
                        <div className="flex items-center gap-2 mt-0.5">
                          <div className="w-2 h-2 rounded-full bg-green-500"></div>
                          <span className="text-xs text-neutral-600">Always available</span>
                        </div>
                      </div>
                    </div>
                    <Button
                      variant="ghost"
                      size="icon"
                      onClick={() => setIsOpen(false)}
                      className="h-8 w-8"
                    >
                      <X className="w-4 h-4" />
                    </Button>
                  </div>
                </CardHeader>

                {/* Content */}
                <CardContent className="p-0 flex-1 overflow-hidden flex flex-col min-h-0">
                  <ScrollArea className="flex-1">
                    <div className="p-4">
                      {/* Actions Section */}
                      <div className="mb-6">
                        <p className="text-xs text-neutral-600 mb-4">
                          Quick actions for {section}:
                        </p>
                        <div className="space-y-3">
                          {actions.map((action, idx) => (
                            <button
                              key={idx}
                              onClick={() => handleActionClick(action)}
                              className="w-full p-4 bg-white border border-neutral-200 rounded-lg hover:border-blue-300 hover:bg-blue-50/50 transition-all text-left group"
                            >
                              <div className="flex items-start gap-3">
                                <div className="w-10 h-10 rounded-lg bg-blue-100 flex items-center justify-center flex-shrink-0 group-hover:bg-blue-200 transition-colors">
                                  <action.icon className="w-5 h-5 text-blue-600" />
                                </div>
                                <div className="flex-1 min-w-0">
                                  <p className="text-sm text-neutral-900 mb-1">{action.label}</p>
                                  <p className="text-xs text-neutral-600">{action.description}</p>
                                </div>
                              </div>
                            </button>
                          ))}
                        </div>

                        {/* AI Notice */}
                        <div className="mt-4 p-3 bg-blue-50 border border-blue-200 rounded-lg">
                          <div className="flex items-start gap-2">
                            <Badge variant="outline" className="bg-blue-100 border-blue-300 text-blue-700 text-xs flex-shrink-0">
                              AI
                            </Badge>
                            <p className="text-xs text-neutral-700">
                              All actions are AI-assisted and logged to Activity. Remote actions require your consent.
                            </p>
                          </div>
                        </div>
                      </div>

                      {/* Chat Messages */}
                      <div className="space-y-4 pt-4 border-t border-neutral-200">
                        {messages.map((message, idx) => (
                          <div
                            key={idx}
                            className={`flex ${message.role === 'user' ? 'justify-end' : 'justify-start'}`}
                          >
                            <div
                              className={`max-w-[85%] rounded-lg p-3 ${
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
                        <div ref={messagesEndRef}></div>
                      </div>
                    </div>
                  </ScrollArea>

                  {/* Chat Input */}
                  <div className="p-4 border-t border-neutral-200 bg-white flex-shrink-0">
                    <div className="relative">
                      <Input
                        placeholder="Ask anything..."
                        value={input}
                        onChange={(e) => setInput(e.target.value)}
                        onKeyDown={(e) => e.key === 'Enter' && handleSend()}
                        className="pr-10"
                      />
                      <Button
                        variant="ghost"
                        size="icon"
                        className="absolute right-1 top-1/2 -translate-y-1/2 h-8 w-8"
                      >
                        <Mic className="w-4 h-4 text-neutral-600" />
                      </Button>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
}