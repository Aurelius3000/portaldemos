import { useState, useEffect, useRef } from 'react';
import { ChevronLeft, ChevronRight, Sparkles, CheckCircle, AlertCircle, Loader2, Search, Mail, History, Calendar, FileText, Wrench, Clock, CreditCard } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { Progress } from './ui/progress';
import { Separator } from './ui/separator';
import { ScrollArea } from './ui/scroll-area';
import { Checkbox } from './ui/checkbox';

interface Message {
  role: 'user' | 'assistant' | 'diagnostic';
  content: string;
  timestamp: string;
  diagnostic?: DiagnosticStep;
}

interface DiagnosticStep {
  step: number;
  question: string;
  options: Array<{ label: string; value: string; selected?: boolean }>;
}

interface Scene {
  id: number;
  title: string;
  description: string;
  messages: Message[];
  showScanning?: boolean;
  showMenu?: boolean;
}

const scenes: Scene[] = [
  {
    id: 1,
    title: 'Scene 1 — Homeowner Opens the Portal',
    description: 'Customer sees mobile menu, then opens AI Assistant',
    showMenu: true,
    messages: [
      {
        role: 'assistant',
        content: "Hey, how can I help? 👋",
        timestamp: 'Just now'
      }
    ]
  },
  {
    id: 2,
    title: 'Scene 2 — Problem Definition',
    description: 'Customer describes the issue',
    messages: [
      {
        role: 'assistant',
        content: "Hey, how can I help? 👋",
        timestamp: '3 min ago'
      },
      {
        role: 'user',
        content: "The TV screen is black — nothing shows up when I turn it on.",
        timestamp: '2 min ago'
      },
      {
        role: 'assistant',
        content: "Understood. Let's run through a quick diagnostic together.\n\nI'll guide you step by step.",
        timestamp: 'Just now'
      }
    ]
  },
  {
    id: 3,
    title: 'Scene 3 — Diagnostic Card Appears',
    description: 'Interactive triage card with step-by-step checks',
    messages: [
      {
        role: 'assistant',
        content: "Understood. Let's run through a quick diagnostic together.\n\nI'll guide you step by step.",
        timestamp: '5 min ago'
      },
      {
        role: 'diagnostic',
        content: 'Interactive Diagnostic',
        timestamp: '4 min ago',
        diagnostic: {
          step: 1,
          question: "Check that the TV's power light is on.",
          options: [
            { label: "Yes, it's on", value: 'on', selected: true },
            { label: "No, it's off", value: 'off' }
          ]
        }
      },
      {
        role: 'diagnostic',
        content: 'Interactive Diagnostic',
        timestamp: '3 min ago',
        diagnostic: {
          step: 2,
          question: "Great — next, check that the HDMI cable from your receiver is firmly plugged into HDMI 1 on the TV.",
          options: [
            { label: "Connected", value: 'connected', selected: true },
            { label: "Loose or unplugged", value: 'loose' }
          ]
        }
      },
      {
        role: 'diagnostic',
        content: 'Interactive Diagnostic',
        timestamp: 'Just now',
        diagnostic: {
          step: 3,
          question: "Okay. Is your receiver powered on?",
          options: [
            { label: "Yes", value: 'yes', selected: true },
            { label: "No", value: 'no' }
          ]
        }
      }
    ]
  },
  {
    id: 4,
    title: 'Scene 4 — Contextual Reasoning',
    description: 'AI suggests next step and offers to check system logs',
    messages: [
      {
        role: 'assistant',
        content: "Thanks. Since both devices are powered and the cable is secure, the issue may be with the input source.\n\nTry selecting HDMI 1 on your TV input menu.",
        timestamp: '3 min ago'
      },
      {
        role: 'user',
        content: "Okay… still black.",
        timestamp: '2 min ago'
      },
      {
        role: 'assistant',
        content: "No problem — we'll dig deeper.\n\nWould you like me to check your system logs to see if the receiver recently went offline?",
        timestamp: '2 min ago'
      },
      {
        role: 'user',
        content: "Yes.",
        timestamp: 'Just now'
      }
    ]
  },
  {
    id: 5,
    title: 'Scene 5 — System Insight',
    description: 'AI scans logs and identifies the root cause',
    messages: [
      {
        role: 'assistant',
        content: "Scanning now… 🔍",
        timestamp: '4 min ago'
      },
      {
        role: 'assistant',
        content: "I found it — your receiver dropped offline last night around 10:42 PM.\n\nThat usually happens if the power conditioner was turned off or the surge protector tripped.",
        timestamp: '3 min ago'
      },
      {
        role: 'user',
        content: "Oh! That could be it. Let me check the power strip.",
        timestamp: '2 min ago'
      },
      {
        role: 'user',
        content: "Yep, the power conditioner switch was off. I turned it back on — and the TV just came to life!",
        timestamp: 'Just now'
      }
    ],
    showScanning: true
  },
  {
    id: 6,
    title: 'Scene 6 — Resolution Summary',
    description: 'AI confirms resolution and offers to send summary',
    messages: [
      {
        role: 'assistant',
        content: "Excellent! 🎉\n\nYour theater system is back online. I'll mark this ticket as resolved, but you can reopen it anytime.\n\nWould you like me to send you a quick summary of what we did for future reference?",
        timestamp: '2 min ago'
      },
      {
        role: 'user',
        content: "Yes, please.",
        timestamp: '1 min ago'
      },
      {
        role: 'assistant',
        content: "Done.\n\nSummary sent to your email and stored under Support → History → 'TV Black Screen'.\n\nYou can also share this with your integrator.",
        timestamp: 'Just now'
      }
    ]
  },
  {
    id: 7,
    title: 'Scene 7 — Proactive Tip',
    description: 'AI offers monitoring and closes conversation',
    messages: [
      {
        role: 'assistant',
        content: "Before you go — would you like me to set a reminder to alert you if this component goes offline again?",
        timestamp: '4 min ago'
      },
      {
        role: 'user',
        content: "Sure.",
        timestamp: '3 min ago'
      },
      {
        role: 'assistant',
        content: "Perfect. I'll watch for connectivity drops and send a text if it happens again.\n\nAnything else I can help with?",
        timestamp: '2 min ago'
      },
      {
        role: 'user',
        content: "Nope, that's all. Thanks!",
        timestamp: '1 min ago'
      },
      {
        role: 'assistant',
        content: "You're very welcome! Enjoy your theater — and your next movie night. 🍿🎬",
        timestamp: 'Just now'
      }
    ]
  }
];

export function TroubleshootingStoryDemo() {
  const [currentScene, setCurrentScene] = useState(0);
  const [showScanning, setShowScanning] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);
  const scene = scenes[currentScene];

  // Auto-scroll chat to bottom
  useEffect(() => {
    if (messagesEndRef.current) {
      messagesEndRef.current.scrollIntoView({ behavior: 'smooth' });
    }
  }, [scene.messages]);

  // Scroll to top when scene changes
  useEffect(() => {
    if (contentRef.current) {
      contentRef.current.scrollTop = 0;
    }
  }, [currentScene]);

  // Show scanning animation on scene 5
  useEffect(() => {
    if (scene.showScanning && currentScene === 4) {
      setShowScanning(true);
      const timer = setTimeout(() => setShowScanning(false), 2000);
      return () => clearTimeout(timer);
    }
  }, [currentScene, scene.showScanning]);

  const nextScene = () => {
    if (currentScene < scenes.length - 1) {
      setCurrentScene(currentScene + 1);
    }
  };

  const prevScene = () => {
    if (currentScene > 0) {
      setCurrentScene(currentScene - 1);
    }
  };

  return (
    <div ref={contentRef} className="h-full bg-neutral-50 overflow-auto">
      {/* Story Navigation */}
      <div className="border-b border-neutral-200 bg-white sticky top-0 z-20">
        <div className="max-w-3xl mx-auto p-4">
          <div className="flex items-center justify-between mb-3">
            <div className="flex-1">
              <h2 className="text-neutral-900">AI Troubleshooting Demo</h2>
              <p className="text-sm text-neutral-600 mt-1">
                Scene {scene.id} of {scenes.length}: {scene.title}
              </p>
              <p className="text-xs text-neutral-500 mt-1">{scene.description}</p>
            </div>
            <div className="flex items-center gap-2">
              <Button
                variant="outline"
                size="sm"
                onClick={prevScene}
                disabled={currentScene === 0}
              >
                <ChevronLeft className="w-4 h-4 mr-1" />
                Previous
              </Button>
              <Button
                variant="outline"
                size="sm"
                onClick={nextScene}
                disabled={currentScene === scenes.length - 1}
              >
                Next
                <ChevronRight className="w-4 h-4 ml-1" />
              </Button>
            </div>
          </div>
          <Progress value={(currentScene / (scenes.length - 1)) * 100} />
        </div>
      </div>

      {/* Mobile Device Frame */}
      <div className="flex items-center justify-center min-h-[calc(100vh-140px)] p-6">
        <div className="w-full max-w-md">
          {/* Mobile Phone Frame */}
          <div className="bg-neutral-900 rounded-[3rem] p-4 shadow-2xl">
            {/* Phone Notch */}
            <div className="bg-black rounded-t-[2.5rem] pt-2 pb-1 px-6">
              <div className="flex items-center justify-center">
                <div className="w-20 h-6 bg-neutral-900 rounded-full"></div>
              </div>
            </div>

            {/* Phone Screen */}
            <div className="bg-white rounded-b-[2rem] overflow-hidden" style={{ height: '700px' }}>
              {scene.showMenu ? (
                // Menu View for Scene 1
                <div className="h-full flex flex-col">
                  {/* Header */}
                  <div className="bg-gradient-to-r from-blue-50 to-white border-b border-neutral-200 p-4">
                    <h1 className="text-lg text-neutral-900">D-Tools Portal</h1>
                    <p className="text-xs text-neutral-600 mt-0.5">Welcome back, Sarah</p>
                  </div>

                  {/* Menu Grid */}
                  <div className="flex-1 p-4">
                    <div className="grid grid-cols-2 gap-3">
                      {/* Schedule */}
                      <Card className="border-neutral-200 hover:border-blue-300 transition-colors cursor-pointer">
                        <CardContent className="p-4 text-center">
                          <div className="w-12 h-12 rounded-full bg-purple-100 flex items-center justify-center mx-auto mb-3">
                            <Calendar className="w-6 h-6 text-purple-600" />
                          </div>
                          <h3 className="text-sm text-neutral-900 mb-1">Schedule</h3>
                          <p className="text-xs text-neutral-600">Track progress</p>
                        </CardContent>
                      </Card>

                      {/* Proposals */}
                      <Card className="border-neutral-200 hover:border-blue-300 transition-colors cursor-pointer">
                        <CardContent className="p-4 text-center">
                          <div className="w-12 h-12 rounded-full bg-green-100 flex items-center justify-center mx-auto mb-3">
                            <FileText className="w-6 h-6 text-green-600" />
                          </div>
                          <h3 className="text-sm text-neutral-900 mb-1">Proposals</h3>
                          <p className="text-xs text-neutral-600">Review & approve</p>
                        </CardContent>
                      </Card>

                      {/* Support - Highlighted */}
                      <Card className="border-2 border-blue-300 bg-blue-50 shadow-sm cursor-pointer">
                        <CardContent className="p-4 text-center relative">
                          <div className="absolute -top-2 -right-2 w-5 h-5 rounded-full bg-blue-600 flex items-center justify-center">
                            <Sparkles className="w-3 h-3 text-white" />
                          </div>
                          <div className="w-12 h-12 rounded-full bg-blue-100 flex items-center justify-center mx-auto mb-3">
                            <Wrench className="w-6 h-6 text-blue-600" />
                          </div>
                          <h3 className="text-sm text-neutral-900 mb-1">Support</h3>
                          <p className="text-xs text-blue-700">AI available</p>
                        </CardContent>
                      </Card>

                      {/* Payments */}
                      <Card className="border-neutral-200 hover:border-blue-300 transition-colors cursor-pointer">
                        <CardContent className="p-4 text-center">
                          <div className="w-12 h-12 rounded-full bg-amber-100 flex items-center justify-center mx-auto mb-3">
                            <CreditCard className="w-6 h-6 text-amber-600" />
                          </div>
                          <h3 className="text-sm text-neutral-900 mb-1">Payments</h3>
                          <p className="text-xs text-neutral-600">View invoices</p>
                        </CardContent>
                      </Card>
                    </div>

                    {/* Recent Activity */}
                    <div className="mt-6">
                      <h2 className="text-sm text-neutral-700 mb-3">Recent Activity</h2>
                      <Card className="border-neutral-200">
                        <CardContent className="p-3">
                          <div className="flex items-start gap-3">
                            <div className="w-8 h-8 rounded-full bg-blue-100 flex items-center justify-center flex-shrink-0">
                              <Clock className="w-4 h-4 text-blue-600" />
                            </div>
                            <div className="flex-1 min-w-0">
                              <p className="text-sm text-neutral-900">Service Issue Logged</p>
                              <p className="text-xs text-neutral-600 mt-0.5">Theater system - TV screen black</p>
                              <p className="text-xs text-neutral-500 mt-1">2 hours ago</p>
                            </div>
                          </div>
                        </CardContent>
                      </Card>
                    </div>
                  </div>
                </div>
              ) : (
                // Chat View for other scenes
                <>
                  {/* Mobile Header */}
                  <div className="bg-gradient-to-r from-blue-50 to-white border-b border-neutral-200 p-4">
                    <div className="flex items-center justify-between mb-2">
                      <h1 className="text-lg text-neutral-900">Support</h1>
                      <Badge variant="outline" className="bg-green-50 text-green-700 border-green-300">
                        Active
                      </Badge>
                    </div>
                    <div className="flex items-center gap-2">
                      <div className="w-8 h-8 rounded-full bg-blue-600 flex items-center justify-center">
                        <Sparkles className="w-4 h-4 text-white" />
                      </div>
                      <div>
                        <p className="text-sm text-neutral-900">D-Tools Assist</p>
                        <div className="flex items-center gap-1.5">
                          <div className="w-1.5 h-1.5 rounded-full bg-green-500"></div>
                          <span className="text-xs text-neutral-600">Online</span>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Chat Messages */}
                  <ScrollArea className="h-[calc(700px-140px)]">
                <div className="p-4 space-y-4">
                  {scene.messages.map((message, idx) => (
                    <div key={idx}>
                      {message.role === 'diagnostic' && message.diagnostic ? (
                        // Diagnostic Card
                        <Card className="border-2 border-blue-200 bg-blue-50">
                          <CardHeader className="pb-3">
                            <div className="flex items-center gap-2">
                              <Badge variant="outline" className="bg-blue-100 border-blue-300 text-blue-700 text-xs">
                                AI Diagnostic
                              </Badge>
                              <span className="text-xs text-neutral-600">Step {message.diagnostic.step} of 3</span>
                            </div>
                          </CardHeader>
                          <CardContent>
                            <p className="text-sm text-neutral-900 mb-3">
                              {message.diagnostic.question}
                            </p>
                            <div className="space-y-2">
                              {message.diagnostic.options.map((option, optIdx) => (
                                <div
                                  key={optIdx}
                                  className={`flex items-center gap-3 p-3 rounded-lg border-2 transition-colors ${
                                    option.selected
                                      ? 'bg-blue-100 border-blue-400'
                                      : 'bg-white border-neutral-200'
                                  }`}
                                >
                                  <div className={`w-5 h-5 rounded border-2 flex items-center justify-center ${
                                    option.selected
                                      ? 'bg-blue-600 border-blue-600'
                                      : 'bg-white border-neutral-300'
                                  }`}>
                                    {option.selected && (
                                      <CheckCircle className="w-4 h-4 text-white" />
                                    )}
                                  </div>
                                  <span className="text-sm text-neutral-900">{option.label}</span>
                                </div>
                              ))}
                            </div>
                          </CardContent>
                        </Card>
                      ) : (
                        // Regular Chat Message
                        <div className={`flex ${message.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                          <div
                            className={`max-w-[85%] rounded-2xl px-4 py-3 ${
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
                            <p className="text-sm whitespace-pre-line">{message.content}</p>
                            <p className={`text-xs mt-1 ${
                              message.role === 'user' ? 'text-blue-100' : 'text-neutral-500'
                            }`}>
                              {message.timestamp}
                            </p>
                          </div>
                        </div>
                      )}
                    </div>
                  ))}

                  {/* Scanning Animation */}
                  {currentScene === 4 && showScanning && (
                    <Card className="border-blue-200 bg-blue-50">
                      <CardContent className="pt-6">
                        <div className="flex items-center gap-3">
                          <Loader2 className="w-5 h-5 text-blue-600 animate-spin" />
                          <div>
                            <p className="text-sm text-neutral-900">Checking system connectivity...</p>
                            <p className="text-xs text-neutral-600 mt-1">Analyzing logs from last 24 hours</p>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  )}

                  {/* Resolution Card (Scene 6) */}
                  {currentScene === 5 && (
                    <Card className="border-green-200 bg-green-50">
                      <CardContent className="pt-4">
                        <div className="flex items-start gap-3">
                          <CheckCircle className="w-5 h-5 text-green-600 flex-shrink-0 mt-0.5" />
                          <div>
                            <p className="text-sm text-green-900 mb-1">Issue Resolved</p>
                            <p className="text-xs text-green-700">Ticket #SR-2847 marked as complete</p>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  )}

                  {/* Summary Sent Card (Scene 6) */}
                  {currentScene === 5 && scene.messages.length > 2 && (
                    <Card className="border-blue-200 bg-blue-50 mt-4">
                      <CardContent className="pt-4">
                        <div className="flex items-start gap-3">
                          <Mail className="w-5 h-5 text-blue-600 flex-shrink-0 mt-0.5" />
                          <div>
                            <p className="text-sm text-neutral-900 mb-1">Summary Sent</p>
                            <p className="text-xs text-neutral-600">Email: john@example.com</p>
                            <p className="text-xs text-neutral-600">Portal: Support → History</p>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  )}

                  {/* Monitoring Enabled Card (Scene 7) */}
                  {currentScene === 6 && scene.messages.length > 2 && (
                    <Card className="border-blue-200 bg-blue-50 mt-4">
                      <CardContent className="pt-4">
                        <div className="flex items-start gap-3">
                          <AlertCircle className="w-5 h-5 text-blue-600 flex-shrink-0 mt-0.5" />
                          <div>
                            <p className="text-sm text-neutral-900 mb-1">Monitoring Enabled</p>
                            <p className="text-xs text-neutral-600">You'll receive a text alert if your theater receiver goes offline</p>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  )}

                  <div ref={messagesEndRef}></div>
                </div>
              </ScrollArea>

                  {/* Mobile Input */}
                  <div className="border-t border-neutral-200 p-3 bg-white">
                    <div className="flex items-center gap-2">
                      <div className="flex-1 bg-neutral-100 rounded-full px-4 py-2">
                        <p className="text-sm text-neutral-500">Ask anything...</p>
                      </div>
                      <div className="w-8 h-8 rounded-full bg-blue-600 flex items-center justify-center">
                        <Sparkles className="w-4 h-4 text-white" />
                      </div>
                    </div>
                    <p className="text-xs text-neutral-500 mt-2 text-center">
                      Navigate scenes to see conversation
                    </p>
                  </div>
                </>
              )}
            </div>
          </div>

          {/* Device Label */}
          <p className="text-center text-sm text-neutral-600 mt-4">
            iPhone 15 Pro • Mobile Customer Portal
          </p>
        </div>
      </div>
    </div>
  );
}
