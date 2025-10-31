import { useState } from 'react';
import { FileText, User, Sparkles, Paperclip, ThumbsUp, MessageCircle, Filter, Search, X, CheckCircle, DollarSign, Calendar } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { Avatar, AvatarFallback } from './ui/avatar';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';
import { Input } from './ui/input';

type MessageType = 'ai' | 'human' | 'system' | 'user';

interface Message {
  id: string;
  type: MessageType;
  author?: string;
  role?: string;
  content: string;
  timestamp: string;
  actions?: Array<{ label: string; variant?: 'default' | 'outline' }>;
  attachments?: Array<{ name: string; type: string }>;
}

const mockMessages: Message[] = [
  {
    id: '1',
    type: 'system',
    content: 'Proposal v3 uploaded by Sarah Chen',
    timestamp: '2 hours ago',
    actions: [
      { label: 'View Document', variant: 'default' },
      { label: 'Ask AI', variant: 'outline' }
    ]
  },
  {
    id: '2',
    type: 'ai',
    content: 'I noticed the new proposal includes updated lighting specifications. Would you like a summary of the changes from version 2?',
    timestamp: '2 hours ago',
    actions: [
      { label: 'Yes, summarize', variant: 'default' },
      { label: 'No thanks', variant: 'outline' }
    ]
  },
  {
    id: '3',
    type: 'user',
    content: 'Yes, please show me what changed.',
    timestamp: '1 hour ago'
  },
  {
    id: '4',
    type: 'ai',
    content: 'Here are the key changes in Proposal v3:\n\n• Living room: Changed from 6 recessed lights to 8 LED strips with dimming\n• Added: Lutron lighting scene control ($2,400)\n• Removed: Basic dimmer switches\n• Net change: +$1,850\n\nThe new design provides more flexibility and better ambient lighting control. Total project cost is now $85,000.',
    timestamp: '1 hour ago'
  },
  {
    id: '5',
    type: 'human',
    author: 'Sarah Chen',
    role: 'Project Manager',
    content: 'Hi John! I uploaded the revised proposal with the lighting upgrades we discussed. The LED strips will give you much better control and ambiance. Let me know if you have any questions!',
    timestamp: '55 minutes ago'
  },
  {
    id: '6',
    type: 'user',
    content: 'Thanks Sarah! The changes look great. When do you need approval?',
    timestamp: '30 minutes ago'
  },
  {
    id: '7',
    type: 'human',
    author: 'Sarah Chen',
    role: 'Project Manager',
    content: 'Ideally by end of week so we can order the materials and stay on schedule. No rush though!',
    timestamp: '25 minutes ago'
  },
  {
    id: '8',
    type: 'system',
    content: 'Payment received: $18,500 (Milestone 3)',
    timestamp: 'Yesterday',
  },
  {
    id: '9',
    type: 'ai',
    content: 'Payment confirmed! You\'ve now paid $68,500 of the $85,000 total. Next payment of $16,500 will be due at project completion.',
    timestamp: 'Yesterday'
  }
];

export function ActivityStream() {
  const [filter, setFilter] = useState<'all' | 'ai' | 'human' | 'system'>('all');
  const [newMessage, setNewMessage] = useState('');
  const [searchQuery, setSearchQuery] = useState('');
  const [isSearching, setIsSearching] = useState(false);

  const filteredMessages = filter === 'all' 
    ? mockMessages 
    : mockMessages.filter(m => m.type === filter);

  // Search functionality
  const searchedMessages = searchQuery.trim() 
    ? filteredMessages.filter(m => 
        m.content.toLowerCase().includes(searchQuery.toLowerCase()) ||
        m.author?.toLowerCase().includes(searchQuery.toLowerCase())
      )
    : filteredMessages;

  const handleClearSearch = () => {
    setSearchQuery('');
    setIsSearching(false);
  };

  const renderMessage = (message: Message) => {
    const isAI = message.type === 'ai';
    const isHuman = message.type === 'human';
    const isSystem = message.type === 'system';
    const isUser = message.type === 'user';

    return (
      <div key={message.id} className={`flex gap-3 ${isUser ? 'justify-end' : 'justify-start'}`}>
        {!isUser && (
          <Avatar className="w-10 h-10 flex-shrink-0">
            <AvatarFallback className={
              isAI ? 'bg-blue-600 text-white' : 
              isSystem ? 'bg-neutral-200 text-neutral-600' : 
              'bg-blue-100 text-blue-700'
            }>
              {isAI ? '✳️' : isSystem ? '⚙️' : 'SC'}
            </AvatarFallback>
          </Avatar>
        )}

        <div className={`flex-1 max-w-2xl ${isUser ? 'flex justify-end' : ''}`}>
          <Card className={
            isAI ? 'border-blue-200 bg-blue-50' : 
            isSystem ? 'bg-neutral-50 border-neutral-200' : 
            isUser ? 'bg-blue-600 text-white border-blue-600' :
            'bg-white'
          }>
            <CardContent className="pt-4 pb-4">
              {/* Header */}
              {!isUser && (
                <div className="flex items-center gap-2 mb-2">
                  {isAI && (
                    <>
                      <span className="text-sm text-blue-900">D-Tools Assist</span>
                      <Badge variant="outline" className="bg-blue-100 border-blue-300 text-blue-700 text-xs">
                        AI
                      </Badge>
                    </>
                  )}
                  {isHuman && (
                    <>
                      <span className="text-sm text-neutral-900">{message.author}</span>
                      <span className="text-xs text-neutral-500">• {message.role}</span>
                    </>
                  )}
                  {isSystem && (
                    <span className="text-sm text-neutral-600">System Update</span>
                  )}
                </div>
              )}

              {/* Content */}
              <p className={`text-sm whitespace-pre-line ${isUser ? 'text-white' : 'text-neutral-700'}`}>
                {message.content}
              </p>

              {/* Actions */}
              {message.actions && (
                <div className="flex gap-2 mt-4">
                  {message.actions.map((action, idx) => (
                    <Button 
                      key={idx} 
                      size="sm" 
                      variant={action.variant || 'default'}
                      className={action.variant === 'outline' ? 'border-blue-300 text-blue-700 hover:bg-blue-100' : ''}
                    >
                      {action.label}
                    </Button>
                  ))}
                </div>
              )}

              {/* Timestamp */}
              <p className={`text-xs mt-2 ${isUser ? 'text-blue-100' : 'text-neutral-500'}`}>
                {message.timestamp}
              </p>
            </CardContent>
          </Card>
        </div>

        {isUser && (
          <Avatar className="w-10 h-10 flex-shrink-0">
            <AvatarFallback className="bg-neutral-200 text-neutral-700">
              JD
            </AvatarFallback>
          </Avatar>
        )}
      </div>
    );
  };

  return (
    <div className="flex h-full">
      {/* Main Content */}
      <div className="flex-1 flex flex-col">
        {/* Header */}
        <div className="p-6 border-b border-neutral-200 bg-white">
          <div className="flex items-center justify-between mb-4">
            <h1 className="text-neutral-900">Activity Stream</h1>
            <Button 
              variant="outline" 
              size="sm"
              onClick={() => setIsSearching(!isSearching)}
            >
              <Search className="w-4 h-4 mr-2" />
              Search Conversations
            </Button>
          </div>

          {/* Search Bar */}
          {isSearching && (
            <div className="mb-4">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-neutral-400" />
                <Input
                  placeholder="Search messages, people, or topics..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="pl-10 pr-10"
                />
                {searchQuery && (
                  <button
                    onClick={handleClearSearch}
                    className="absolute right-3 top-1/2 transform -translate-y-1/2 text-neutral-400 hover:text-neutral-600"
                  >
                    <X className="w-4 h-4" />
                  </button>
                )}
              </div>
              {searchQuery && (
                <p className="text-sm text-neutral-600 mt-2">
                  Found {searchedMessages.length} message{searchedMessages.length !== 1 ? 's' : ''} matching "{searchQuery}"
                </p>
              )}
            </div>
          )}
          
          {/* Filters */}
          <Tabs value={filter} onValueChange={(v) => setFilter(v as any)} className="w-full">
            <TabsList>
              <TabsTrigger value="all">All</TabsTrigger>
              <TabsTrigger value="ai">AI</TabsTrigger>
              <TabsTrigger value="human">Team</TabsTrigger>
              <TabsTrigger value="system">System</TabsTrigger>
            </TabsList>
          </Tabs>
        </div>

        {/* Messages */}
        <div className="flex-1 overflow-auto p-6 space-y-4 bg-neutral-50">
          {searchedMessages.length > 0 ? (
            searchedMessages.map(renderMessage)
          ) : (
            <div className="flex flex-col items-center justify-center py-12">
              <Search className="w-12 h-12 text-neutral-300 mb-3" />
              <p className="text-neutral-600">No messages found matching "{searchQuery}"</p>
              <Button 
                variant="outline" 
                size="sm" 
                onClick={handleClearSearch}
                className="mt-3"
              >
                Clear Search
              </Button>
            </div>
          )}
        </div>

        {/* Input */}
        <div className="p-4 border-t border-neutral-200 bg-white">
          <div className="flex gap-2">
            <Input 
              placeholder="Type a message or ask a question..."
              value={newMessage}
              onChange={(e) => setNewMessage(e.target.value)}
              className="flex-1"
            />
            <Button variant="outline" size="icon">
              <Paperclip className="w-5 h-5" />
            </Button>
            <Button>Send</Button>
          </div>
          <p className="text-xs text-neutral-500 mt-2">
            💡 Tip: Ask AI anything about your project, payments, or schedule
          </p>
        </div>
      </div>

      {/* Right Context Panel */}
      <div className="w-80 border-l border-neutral-200 bg-white p-6 overflow-auto hidden lg:block">
        {isSearching && (
          <>
            <h3 className="text-neutral-900 mb-4">Quick Searches</h3>
            <div className="space-y-2 mb-6">
              <Button 
                variant="outline" 
                size="sm" 
                className="w-full justify-start text-xs"
                onClick={() => setSearchQuery('proposal')}
              >
                <Search className="w-3 h-3 mr-2" />
                Find proposal messages
              </Button>
              <Button 
                variant="outline" 
                size="sm" 
                className="w-full justify-start text-xs"
                onClick={() => setSearchQuery('payment')}
              >
                <Search className="w-3 h-3 mr-2" />
                Find payment updates
              </Button>
              <Button 
                variant="outline" 
                size="sm" 
                className="w-full justify-start text-xs"
                onClick={() => setSearchQuery('lighting')}
              >
                <Search className="w-3 h-3 mr-2" />
                Find lighting discussions
              </Button>
              <Button 
                variant="outline" 
                size="sm" 
                className="w-full justify-start text-xs"
                onClick={() => setSearchQuery('Sarah')}
              >
                <Search className="w-3 h-3 mr-2" />
                Messages from Sarah
              </Button>
            </div>

            <Card className="mb-6 bg-blue-50 border-blue-200">
              <CardContent className="pt-4">
                <div className="flex items-center gap-2 mb-2">
                  <Sparkles className="w-4 h-4 text-blue-600" />
                  <p className="text-sm text-blue-900">AI Search Tips</p>
                </div>
                <p className="text-xs text-neutral-700">
                  Try searching for topics, names, or dates. AI can help you find specific conversations quickly.
                </p>
              </CardContent>
            </Card>
          </>
        )}

        <h3 className="text-neutral-900 mb-4">Quick Actions</h3>
        
        <div className="space-y-3 mb-6">
          <Button variant="outline" className="w-full justify-start">
            <Sparkles className="w-4 h-4 mr-2" />
            Ask AI about project
          </Button>
          <Button variant="outline" className="w-full justify-start">
            <FileText className="w-4 h-4 mr-2" />
            View all documents
          </Button>
          <Button variant="outline" className="w-full justify-start">
            <MessageCircle className="w-4 h-4 mr-2" />
            Contact your PM
          </Button>
        </div>

        <h3 className="text-neutral-900 mb-4">Team Status</h3>
        <div className="space-y-3">
          <div className="flex items-center gap-3">
            <Avatar className="w-8 h-8">
              <AvatarFallback className="bg-green-100 text-green-700">SC</AvatarFallback>
            </Avatar>
            <div className="flex-1">
              <p className="text-sm text-neutral-900">Sarah Chen</p>
              <div className="flex items-center gap-1">
                <div className="w-2 h-2 rounded-full bg-green-500"></div>
                <p className="text-xs text-neutral-600">Online</p>
              </div>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <Avatar className="w-8 h-8">
              <AvatarFallback className="bg-blue-600 text-white">✳️</AvatarFallback>
            </Avatar>
            <div className="flex-1">
              <p className="text-sm text-neutral-900">D-Tools Assist</p>
              <div className="flex items-center gap-1">
                <div className="w-2 h-2 rounded-full bg-green-500"></div>
                <p className="text-xs text-neutral-600">Always available</p>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-6 p-4 bg-blue-50 border border-blue-200 rounded-lg">
          <p className="text-sm text-blue-900 mb-2">Office Hours</p>
          <p className="text-xs text-blue-700">Mon-Fri: 9 AM - 6 PM EST</p>
          <p className="text-xs text-blue-600 mt-2">
            Your team is online. AI is available 24/7.
          </p>
        </div>
      </div>
    </div>
  );
}