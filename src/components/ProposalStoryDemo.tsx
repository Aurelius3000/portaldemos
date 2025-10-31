import { useState, useEffect, useRef } from 'react';
import { ChevronLeft, ChevronRight, Sparkles, CheckCircle, Clock, DollarSign, Package, ArrowRight, Download, FileText, X, Mic, Zap, MessageCircle } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { Progress } from './ui/progress';
import { Separator } from './ui/separator';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';
import { ScrollArea } from './ui/scroll-area';
import { Input } from './ui/input';

interface Message {
  role: 'user' | 'assistant';
  content: string;
  timestamp: string;
}

interface ProposalLineItem {
  category: string;
  description: string;
  amount: number;
  highlight?: boolean;
  isNew?: boolean;
}

interface ProposalState {
  total: number;
  deposit: number;
  lineItems: ProposalLineItem[];
  version: string;
}

interface AssistAction {
  icon: React.ElementType;
  label: string;
  description: string;
}

interface Scene {
  id: number;
  title: string;
  description: string;
  messages: Message[];
  proposalState: ProposalState;
  assistActions?: AssistAction[];
  showProposalHighlights?: boolean;
}

const scenes: Scene[] = [
  {
    id: 1,
    title: 'Scene 1 — Welcome Message',
    description: 'Customer opens portal, AI greets with proactive message',
    messages: [
      {
        role: 'assistant',
        content: "Your proposal is ready — want me to summarize it for you?",
        timestamp: 'Just now'
      }
    ],
    proposalState: {
      version: 'v3',
      total: 18450,
      deposit: 3690,
      lineItems: [
        { category: 'Living Room A/V', description: 'Sonos soundbar, speakers, Control4', amount: 6200 },
        { category: 'Home Theater', description: '7.1 surround, 65" display, receiver', amount: 8500 },
        { category: 'Patio Audio', description: 'Outdoor speakers (4), zone controller', amount: 3750 }
      ]
    },
    assistActions: [
      { icon: Zap, label: "Summarize proposal", description: "Get overview of rooms & costs" },
      { icon: FileText, label: "Compare to previous", description: "Show what changed from v2" },
      { icon: MessageCircle, label: "Ask questions", description: "Get help understanding details" }
    ]
  },
  {
    id: 2,
    title: 'Scene 2 — Summary Request',
    description: 'Customer requests summary, AI provides overview',
    messages: [
      {
        role: 'assistant',
        content: "Your proposal is ready — want me to summarize it for you?",
        timestamp: '2 min ago'
      },
      {
        role: 'user',
        content: "Yes, please.",
        timestamp: '1 min ago'
      },
      {
        role: 'assistant',
        content: "This proposal includes 3 rooms — Living Room, Theater, and Patio — with 22 devices total.\n\nEstimated cost: $18,450.\n\nYour next milestone payment after approval is 20% ($3,690).\n\nWould you like me to highlight what's new compared to your last version?",
        timestamp: 'Just now'
      }
    ],
    proposalState: {
      version: 'v3',
      total: 18450,
      deposit: 3690,
      lineItems: [
        { category: 'Living Room A/V', description: 'Sonos soundbar, speakers, Control4', amount: 6200 },
        { category: 'Home Theater', description: '7.1 surround, 65" display, receiver', amount: 8500 },
        { category: 'Patio Audio', description: 'Outdoor speakers (4), zone controller', amount: 3750 }
      ]
    }
  },
  {
    id: 3,
    title: 'Scene 3 — Highlighting Changes',
    description: 'AI explains what changed from previous version',
    messages: [
      {
        role: 'assistant',
        content: "This proposal includes 3 rooms — Living Room, Theater, and Patio — with 22 devices total.\n\nEstimated cost: $18,450.\n\nYour next milestone payment after approval is 20% ($3,690).\n\nWould you like me to highlight what's new compared to your last version?",
        timestamp: '3 min ago'
      },
      {
        role: 'user',
        content: "Yes, please.",
        timestamp: '2 min ago'
      },
      {
        role: 'assistant',
        content: "This version adds a Control4 lighting keypad in the living room (+$280 hardware, +$120 labor) and replaces two ceiling speakers with in-wall models for better sound imaging.",
        timestamp: 'Just now'
      }
    ],
    proposalState: {
      version: 'v3',
      total: 18450,
      deposit: 3690,
      lineItems: [
        { category: 'Living Room A/V', description: 'Soundbar, in-wall speakers, Control4 keypad', amount: 6200, highlight: true },
        { category: '  • Control4 Keypad', description: 'Wall-mounted scene controller', amount: 400, isNew: true },
        { category: '  • In-wall Speakers', description: 'Episode Signature 1700 (2)', amount: 800, isNew: true },
        { category: 'Home Theater', description: '7.1 surround, 65" display, receiver', amount: 8500 },
        { category: 'Patio Audio', description: 'Outdoor speakers (4), zone controller', amount: 3750 }
      ]
    },
    showProposalHighlights: true
  },
  {
    id: 4,
    title: 'Scene 4 — Customer Curiosity',
    description: 'Customer asks about in-wall speaker advantages and alternatives',
    messages: [
      {
        role: 'assistant',
        content: "This version adds a Control4 lighting keypad in the living room (+$280 hardware, +$120 labor) and replaces two ceiling speakers with in-wall models for better sound imaging.",
        timestamp: '4 min ago'
      },
      {
        role: 'user',
        content: "Remind me of the advantages of the in-wall speakers?",
        timestamp: '3 min ago'
      },
      {
        role: 'assistant',
        content: "In-wall speakers provide better left-right separation for music and a cleaner, built-in look.\n\nThe quoted model — Episode Signature 1700 Series — includes pivoting tweeters for tuning and excellent midrange clarity.",
        timestamp: '2 min ago'
      },
      {
        role: 'user',
        content: "I want them to sound great. What are some other options for the in-wall speakers?",
        timestamp: 'Just now'
      }
    ],
    proposalState: {
      version: 'v3',
      total: 18450,
      deposit: 3690,
      lineItems: [
        { category: 'Living Room A/V', description: 'Soundbar, in-wall speakers, Control4 keypad', amount: 6200 },
        { category: '  • Control4 Keypad', description: 'Wall-mounted scene controller', amount: 400 },
        { category: '  • In-wall Speakers', description: 'Episode Signature 1700 (2)', amount: 800, highlight: true },
        { category: 'Home Theater', description: '7.1 surround, 65" display, receiver', amount: 8500 },
        { category: 'Patio Audio', description: 'Outdoor speakers (4), zone controller', amount: 3750 }
      ]
    }
  },
  {
    id: 5,
    title: 'Scene 5 — AI Acknowledges and Prepares Alternatives',
    description: 'AI presents Good/Better/Best speaker options with recommendation',
    messages: [
      {
        role: 'user',
        content: "I want them to sound great. What are some other options for the in-wall speakers?",
        timestamp: '5 min ago'
      },
      {
        role: 'assistant',
        content: "Here are some options we have experience with that fit your space and wiring:\n\n💚 Good: Polk Audio 265-RT — solid performance, dual woofers, great value at $299 each.\n\n💙 Better: Klipsch R-5800-W II In-Wall Speaker — upgraded bass and cinematic soundstage, $999 each, excellent for larger rooms.\n\n⭐ Best: KEF Ci4100QL-THX In-Wall Speakers — THX certified, audiophile-grade with Uni-Q driver array, $1,399 each.\n\nBased on your setup, I'd recommend the KEF Ci4100QL-THX for the best acoustic performance and long-term satisfaction.",
        timestamp: 'Just now'
      }
    ],
    proposalState: {
      version: 'v3',
      total: 18450,
      deposit: 3690,
      lineItems: [
        { category: 'Living Room A/V', description: 'Soundbar, in-wall speakers, Control4 keypad', amount: 6200 },
        { category: '  • Control4 Keypad', description: 'Wall-mounted scene controller', amount: 400 },
        { category: '  • In-wall Speakers', description: 'Episode Signature 1700 (2)', amount: 800, highlight: true },
        { category: 'Home Theater', description: '7.1 surround, 65" display, receiver', amount: 8500 },
        { category: 'Patio Audio', description: 'Outdoor speakers (4), zone controller', amount: 3750 }
      ]
    }
  },
  {
    id: 6,
    title: 'Scene 6 — AI Presents Good / Better / Best Options',
    description: 'Customer selects KEF speakers, AI generates change order',
    messages: [
      {
        role: 'assistant',
        content: "Here are some options we have experience with that fit your space and wiring:\n\n💚 Good: Polk Audio 265-RT — solid performance, dual woofers, great value at $299 each.\n\n💙 Better: Klipsch R-5800-W II In-Wall Speaker — upgraded bass and cinematic soundstage, $999 each, excellent for larger rooms.\n\n⭐ Best: KEF Ci4100QL-THX In-Wall Speakers — THX certified, audiophile-grade with Uni-Q driver array, $1,399 each.\n\nBased on your setup, I'd recommend the KEF Ci4100QL-THX for the best acoustic performance and long-term satisfaction.",
        timestamp: '3 min ago'
      },
      {
        role: 'user',
        content: "Let's go with the KEF speakers.",
        timestamp: '2 min ago'
      },
      {
        role: 'assistant',
        content: "Excellent choice. I'll generate a change order reflecting that.\n\nThe delta is +$500 hardware, labor unchanged.\n\nI'll send it to your integrator for approval and notify you once it's ready.",
        timestamp: 'Just now'
      }
    ],
    proposalState: {
      version: 'v3 (pending update)',
      total: 18950,
      deposit: 3790,
      lineItems: [
        { category: 'Living Room A/V', description: 'Soundbar, KEF in-wall speakers, Control4 keypad', amount: 6700, highlight: true },
        { category: '  • Control4 Keypad', description: 'Wall-mounted scene controller', amount: 400 },
        { category: '  • KEF Ci4100QL-THX', description: 'THX certified in-wall speakers (2)', amount: 1300, isNew: true },
        { category: 'Home Theater', description: '7.1 surround, 65" display, receiver', amount: 8500 },
        { category: 'Patio Audio', description: 'Outdoor speakers (4), zone controller', amount: 3750 }
      ]
    },
    showProposalHighlights: true
  },
  {
    id: 7,
    title: 'Scene 7 — Integrator Approval Notification',
    description: 'Integrator approves change order, AI shows updated total',
    messages: [
      {
        role: 'assistant',
        content: "Good news! Your integrator approved the change order.\n\nThe proposal now includes the KEF Ci4100QL-THX In-Wall Speakers.\n\nWould you like me to show you the updated total and payment schedule?",
        timestamp: '2 min ago'
      },
      {
        role: 'user',
        content: "Yes.",
        timestamp: '1 min ago'
      },
      {
        role: 'assistant',
        content: "New total: $18,950.\n\nDeposit remains 20% ($3,790).\n\nYour next payment milestone is scheduled for when the pre-wire inspection passes.\n\nWould you like to approve and sign?",
        timestamp: 'Just now'
      }
    ],
    proposalState: {
      version: 'v4',
      total: 18950,
      deposit: 3790,
      lineItems: [
        { category: 'Living Room A/V', description: 'Soundbar, KEF in-wall speakers, Control4 keypad', amount: 6700 },
        { category: '  • Control4 Keypad', description: 'Wall-mounted scene controller', amount: 400 },
        { category: '  • KEF Ci4100QL-THX', description: 'THX certified in-wall speakers (2)', amount: 1300 },
        { category: 'Home Theater', description: '7.1 surround, 65" display, receiver', amount: 8500 },
        { category: 'Patio Audio', description: 'Outdoor speakers (4), zone controller', amount: 3750 }
      ]
    }
  },
  {
    id: 8,
    title: 'Scene 8 — Approval & Confirmation',
    description: 'Customer approves, payment processed, installation scheduled',
    messages: [
      {
        role: 'assistant',
        content: "New total: $18,950.\n\nDeposit remains 20% ($3,790).\n\nYour next payment milestone is scheduled for when the pre-wire inspection passes.\n\nWould you like to approve and sign?",
        timestamp: '4 min ago'
      },
      {
        role: 'user',
        content: "Yes.",
        timestamp: '3 min ago'
      },
      {
        role: 'assistant',
        content: "🎉 Great! Payment processed successfully.\n\nYour project is now approved and scheduled to begin Tuesday, Dec 3rd.\n\nI'll send you a pre-installation checklist the day before the team arrives.\n\nIs there anything else you'd like to know?",
        timestamp: '2 min ago'
      },
      {
        role: 'user',
        content: "No, that's everything. Thanks!",
        timestamp: '1 min ago'
      },
      {
        role: 'assistant',
        content: "You're welcome! I'll keep you posted as we get closer to installation day.",
        timestamp: 'Just now'
      }
    ],
    proposalState: {
      version: 'v4 (Approved)',
      total: 18950,
      deposit: 3790,
      lineItems: [
        { category: 'Living Room A/V', description: 'Soundbar, KEF in-wall speakers, Control4 keypad', amount: 6700 },
        { category: '  • Control4 Keypad', description: 'Wall-mounted scene controller', amount: 400 },
        { category: '  • KEF Ci4100QL-THX', description: 'THX certified in-wall speakers (2)', amount: 1300 },
        { category: 'Home Theater', description: '7.1 surround, 65" display, receiver', amount: 8500 },
        { category: 'Patio Audio', description: 'Outdoor speakers (4), zone controller', amount: 3750 }
      ]
    }
  }
];

export function ProposalStoryDemo() {
  const [currentScene, setCurrentScene] = useState(0);
  const [isAssistOpen, setIsAssistOpen] = useState(true);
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

  const isApproved = currentScene === scenes.length - 1;

  return (
    <div className="h-full bg-neutral-50 overflow-auto">
      {/* Story Navigation */}
      <div className="border-b border-neutral-200 bg-white sticky top-0 z-20">
        <div className="max-w-7xl mx-auto p-4">
          <div className="flex items-center justify-between mb-3">
            <div className="flex-1">
              <h2 className="text-neutral-900">AI-Assisted Proposal & Change Order Demo</h2>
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

      {/* Main Content - Two Column Layout */}
      <div className="flex min-h-[calc(100vh-140px)]">
        {/* Left: Proposal View */}
        <div ref={contentRef} className="flex-1 overflow-auto">
          <div className="max-w-4xl mx-auto p-6 lg:p-8">
            {/* Header */}
            <div className="mb-8">
              <div className="flex items-center justify-between mb-4">
                <div>
                  <h1 className="text-neutral-900 mb-2">Home A/V Installation Proposal</h1>
                  <p className="text-neutral-600">Proposal {scene.proposalState.version} • Created by Premier Installations</p>
                </div>
                <Badge variant="outline" className={
                  isApproved
                    ? 'bg-green-50 text-green-700 border-green-300'
                    : 'bg-amber-50 text-amber-700 border-amber-300'
                }>
                  {isApproved ? 'Approved' : 'Pending Approval'}
                </Badge>
              </div>
              <Separator />
            </div>

            {/* AI Summary */}
            {currentScene >= 1 && (
              <Card className="mb-8 border-blue-200 bg-blue-50">
                <CardHeader>
                  <div className="flex items-center gap-2">
                    <Sparkles className="w-5 h-5 text-blue-600" />
                    <CardTitle className="text-base">AI Summary</CardTitle>
                    <Badge variant="outline" className="bg-blue-100 border-blue-300 text-blue-700">
                      AI
                    </Badge>
                  </div>
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-neutral-700">
                    This proposal includes 3 rooms (Living Room, Theater, Patio), 22 devices total. 
                    {currentScene >= 6 && " This version includes upgraded KEF Ci4100QL-THX in-wall speakers for audiophile-grade sound quality."}
                  </p>
                </CardContent>
              </Card>
            )}

            {/* Tabs */}
            <Tabs defaultValue="items" className="mb-8">
              <TabsList>
                <TabsTrigger value="items">Line Items</TabsTrigger>
                <TabsTrigger value="summary">Summary</TabsTrigger>
              </TabsList>

              <TabsContent value="items" className="mt-6">
                <Card>
                  <CardHeader>
                    <CardTitle>Project Line Items</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      {scene.proposalState.lineItems.map((item, idx) => (
                        <div
                          key={idx}
                          className={`flex items-start justify-between p-4 rounded-lg ${
                            item.highlight && scene.showProposalHighlights
                              ? 'bg-amber-50 border border-amber-200'
                              : item.isNew && scene.showProposalHighlights
                              ? 'bg-green-50 border border-green-200'
                              : 'bg-neutral-50'
                          }`}
                        >
                          <div className="flex-1">
                            <div className="flex items-center gap-2 mb-1">
                              <p className={`text-sm ${
                                item.category.startsWith('  •') 
                                  ? 'text-neutral-700 ml-4' 
                                  : 'text-neutral-900'
                              }`}>
                                {item.category}
                              </p>
                              {item.highlight && scene.showProposalHighlights && (
                                <Badge variant="outline" className="bg-amber-100 text-amber-700 border-amber-300 text-xs">
                                  Updated
                                </Badge>
                              )}
                              {item.isNew && scene.showProposalHighlights && (
                                <Badge variant="outline" className="bg-green-100 text-green-700 border-green-300 text-xs">
                                  New
                                </Badge>
                              )}
                            </div>
                            <p className="text-xs text-neutral-600">{item.description}</p>
                          </div>
                          <span className="text-sm text-neutral-900 ml-4">
                            ${item.amount.toLocaleString()}
                          </span>
                        </div>
                      ))}

                      <Separator />

                      <div className="flex items-center justify-between text-neutral-900 pt-2">
                        <span>Total Project Cost</span>
                        <span>${scene.proposalState.total.toLocaleString()}</span>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>

              <TabsContent value="summary" className="mt-6">
                <Card>
                  <CardContent className="pt-6">
                    <div className="grid grid-cols-3 gap-4">
                      <div className="p-4 bg-neutral-50 rounded-lg">
                        <div className="flex items-center gap-2 mb-1">
                          <Package className="w-4 h-4 text-neutral-600" />
                          <p className="text-xs text-neutral-600">Devices</p>
                        </div>
                        <p className="text-xl text-neutral-900">22</p>
                      </div>
                      <div className="p-4 bg-neutral-50 rounded-lg">
                        <div className="flex items-center gap-2 mb-1">
                          <DollarSign className="w-4 h-4 text-neutral-600" />
                          <p className="text-xs text-neutral-600">Total</p>
                        </div>
                        <p className="text-xl text-neutral-900">${scene.proposalState.total.toLocaleString()}</p>
                      </div>
                      <div className="p-4 bg-neutral-50 rounded-lg">
                        <div className="flex items-center gap-2 mb-1">
                          <Clock className="w-4 h-4 text-neutral-600" />
                          <p className="text-xs text-neutral-600">Timeline</p>
                        </div>
                        <p className="text-xl text-neutral-900">3 weeks</p>
                      </div>
                    </div>

                    <Separator className="my-6" />

                    <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
                      <div className="flex items-center justify-between mb-2">
                        <p className="text-sm text-neutral-700">Project Total</p>
                        <p className="text-lg text-neutral-900">${scene.proposalState.total.toLocaleString()}</p>
                      </div>
                      <div className="flex items-center justify-between">
                        <p className="text-sm text-neutral-700">Deposit (20%)</p>
                        <p className="text-lg text-blue-600">${scene.proposalState.deposit.toLocaleString()}</p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>
            </Tabs>

            {/* Actions */}
            {isApproved ? (
              <div className="p-4 bg-green-50 border border-green-200 rounded-lg flex items-center gap-3">
                <CheckCircle className="w-5 h-5 text-green-600 flex-shrink-0" />
                <div>
                  <p className="text-sm text-green-900">Proposal Approved</p>
                  <p className="text-xs text-green-700 mt-1">Installation scheduled for Dec 3, 2025</p>
                </div>
              </div>
            ) : (
              <div className="flex gap-3">
                <Button className="flex-1">
                  <CheckCircle className="w-4 h-4 mr-2" />
                  Approve & Sign
                </Button>
                <Button variant="outline">
                  <MessageCircle className="w-4 h-4 mr-2" />
                  Ask Questions
                </Button>
                <Button variant="outline">
                  <Download className="w-4 h-4 mr-2" />
                  Download PDF
                </Button>
              </div>
            )}
          </div>
        </div>

        {/* Floating AI Assistant (Matches FloatingAssist.tsx) */}
        <AnimatePresence>
          {isAssistOpen && (
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 20 }}
              className="w-96 border-l border-neutral-200 bg-white flex-shrink-0 pt-4"
            >
              <Card className="h-full rounded-none border-0 flex flex-col">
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
                      onClick={() => setIsAssistOpen(false)}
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
                      {/* Quick Actions (only on first scene) */}
                      {scene.assistActions && (
                        <>
                          <div className="mb-6">
                            <p className="text-xs text-neutral-600 mb-4">
                              Quick actions for proposals:
                            </p>
                            <div className="space-y-3">
                              {scene.assistActions.map((action, idx) => (
                                <button
                                  key={idx}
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
                                  All actions are AI-assisted and logged to Activity.
                                </p>
                              </div>
                            </div>
                          </div>
                          <Separator className="mb-4" />
                        </>
                      )}

                      {/* Chat Messages */}
                      <div className="space-y-4">
                        {scene.messages.map((message, idx) => (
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
                              <p className="text-sm whitespace-pre-line">{message.content}</p>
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
                        className="pr-10"
                        disabled
                      />
                      <Button
                        variant="ghost"
                        size="icon"
                        className="absolute right-1 top-1/2 -translate-y-1/2 h-8 w-8"
                        disabled
                      >
                        <Mic className="w-4 h-4 text-neutral-600" />
                      </Button>
                    </div>
                    <p className="text-xs text-neutral-500 mt-2 text-center">
                      Navigate scenes to see conversation
                    </p>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Floating Button (when closed) */}
        <AnimatePresence>
          {!isAssistOpen && (
            <motion.div
              initial={{ scale: 0, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0, opacity: 0 }}
              className="fixed bottom-6 right-6 z-50"
            >
              <Button
                onClick={() => setIsAssistOpen(true)}
                className="h-14 w-14 rounded-full shadow-lg bg-blue-600 hover:bg-blue-700 relative"
              >
                <Sparkles className="w-6 h-6 text-white" />
                <div className="absolute -top-1 -right-1 w-4 h-4 bg-green-500 rounded-full border-2 border-white"></div>
              </Button>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
