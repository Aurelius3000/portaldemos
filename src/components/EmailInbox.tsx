import { useState } from 'react';
import { Mail, Star, Archive, Trash2, Reply, Forward, MoreVertical, Search, X, Paperclip, Send } from 'lucide-react';
import { Card, CardContent } from './ui/card';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { Input } from './ui/input';
import { Textarea } from './ui/textarea';
import { Avatar, AvatarFallback } from './ui/avatar';

interface Email {
  id: string;
  from: string;
  fromInitials: string;
  subject: string;
  preview: string;
  body: string;
  timestamp: string;
  isRead: boolean;
  isStarred: boolean;
  hasAttachment: boolean;
  category: 'project' | 'payment' | 'schedule' | 'service';
}

const mockEmails: Email[] = [
  {
    id: '1',
    from: 'Sarah Chen',
    fromInitials: 'SC',
    subject: 'Proposal v3 Ready for Review',
    preview: 'Hi John! I uploaded the revised proposal with the lighting upgrades we discussed. The LED strips will give you...',
    body: 'Hi John!\n\nI uploaded the revised proposal with the lighting upgrades we discussed. The LED strips will give you much better control and ambiance in the living room.\n\nKey changes:\n• Living room: Changed from 6 recessed lights to 8 LED strips with dimming\n• Added: Lutron lighting scene control ($2,400)\n• Net change: +$1,850\n\nPlease review when you get a chance. Ideally we need approval by end of week to keep the schedule on track.\n\nLet me know if you have any questions!\n\nBest,\nSarah Chen\nProject Manager',
    timestamp: '2 hours ago',
    isRead: false,
    isStarred: false,
    hasAttachment: true,
    category: 'project'
  },
  {
    id: '2',
    from: 'D-Tools Billing',
    fromInitials: 'DT',
    subject: 'Payment Confirmation - Invoice #2847',
    preview: 'Thank you for your payment of $28,500. Your payment has been successfully processed...',
    body: 'Dear John,\n\nThank you for your payment of $28,500 for Invoice #2847.\n\nPayment Details:\n• Amount: $28,500.00\n• Method: Credit Card ending in 4242\n• Date: Nov 27, 2024\n• Invoice: #2847 (Phase 2 - Rough-in)\n\nYour current balance: $0.00\nNext payment due: Dec 15, 2024 ($28,000)\n\nYou can view your complete payment history in the Payments section of your portal.\n\nThank you for choosing D-Tools!\n\nBest regards,\nD-Tools Billing Team',
    timestamp: 'Yesterday',
    isRead: true,
    isStarred: true,
    hasAttachment: false,
    category: 'payment'
  },
  {
    id: '3',
    from: 'Mike Rodriguez',
    fromInitials: 'MR',
    subject: 'Installation Schedule Update',
    preview: 'Quick update on next week schedule. We are planning to start the lighting controller setup on Tuesday...',
    body: 'Hi John,\n\nQuick update on next week\'s schedule:\n\nTuesday, Dec 3: 8am - 4pm\n• Lighting controller installation\n• Living room LED strip mounting\n\nWednesday, Dec 4: 9am - 5pm\n• Fixture installation and wiring\n• Scene programming\n\nThursday, Dec 5: 10am - 2pm\n• Testing and adjustments\n• Quick walkthrough\n\nPlease let us know if you need to adjust any of these times.\n\nThanks,\nMike Rodriguez\nLead Installer',
    timestamp: '2 days ago',
    isRead: true,
    isStarred: false,
    hasAttachment: false,
    category: 'schedule'
  },
  {
    id: '4',
    from: 'Support Team',
    fromInitials: 'ST',
    subject: 'Service Request Resolved - Living Room Dimmer',
    preview: 'Your service request #SR-1847 has been resolved. Our technician adjusted the dimmer settings...',
    body: 'Hi John,\n\nGood news! Your service request #SR-1847 has been resolved.\n\nIssue: Living room dimmer flickering at low levels\nResolution: Adjusted minimum brightness threshold and recalibrated dimmer curve\nCompleted: Nov 25, 2024\nTechnician: David Kim\n\nThe dimmer should now work smoothly across the full brightness range. Please let us know if you experience any further issues.\n\nBest regards,\nD-Tools Support Team',
    timestamp: '5 days ago',
    isRead: true,
    isStarred: false,
    hasAttachment: false,
    category: 'service'
  },
  {
    id: '5',
    from: 'Sarah Chen',
    fromInitials: 'SC',
    subject: 'Pre-wire Inspection Photos',
    preview: 'Photos from today pre-wire inspection attached. Everything passed with flying colors!',
    body: 'Hi John,\n\nGreat news! The pre-wire inspection went perfectly today. Inspector was very impressed with the cable management and planning.\n\nI attached some photos showing:\n• Network cable runs\n• Speaker wire installation\n• Control panel locations\n• Equipment rack layout\n\nWe are right on schedule for the next phase. Drywall team starts tomorrow!\n\nBest,\nSarah',
    timestamp: '1 week ago',
    isRead: true,
    isStarred: false,
    hasAttachment: true,
    category: 'project'
  }
];

export function EmailInbox() {
  const [selectedEmail, setSelectedEmail] = useState<Email | null>(null);
  const [emails, setEmails] = useState<Email[]>(mockEmails);
  const [searchQuery, setSearchQuery] = useState('');
  const [filter, setFilter] = useState<'all' | 'unread' | 'starred'>('all');
  const [isReplying, setIsReplying] = useState(false);
  const [replyText, setReplyText] = useState('');

  const filteredEmails = emails.filter(email => {
    const matchesSearch = searchQuery.trim() === '' || 
      email.subject.toLowerCase().includes(searchQuery.toLowerCase()) ||
      email.from.toLowerCase().includes(searchQuery.toLowerCase()) ||
      email.preview.toLowerCase().includes(searchQuery.toLowerCase());
    
    const matchesFilter = 
      filter === 'all' ? true :
      filter === 'unread' ? !email.isRead :
      filter === 'starred' ? email.isStarred : true;

    return matchesSearch && matchesFilter;
  });

  const unreadCount = emails.filter(e => !e.isRead).length;

  const handleStarToggle = (emailId: string, e: React.MouseEvent) => {
    e.stopPropagation();
    setEmails(emails.map(email => 
      email.id === emailId ? { ...email, isStarred: !email.isStarred } : email
    ));
  };

  const handleMarkAsRead = (emailId: string) => {
    setEmails(emails.map(email => 
      email.id === emailId ? { ...email, isRead: true } : email
    ));
  };

  const handleEmailClick = (email: Email) => {
    setSelectedEmail(email);
    handleMarkAsRead(email.id);
    setIsReplying(false);
    setReplyText('');
  };

  const getCategoryColor = (category: string) => {
    switch (category) {
      case 'project': return 'bg-blue-100 text-blue-700 border-blue-200';
      case 'payment': return 'bg-green-100 text-green-700 border-green-200';
      case 'schedule': return 'bg-purple-100 text-purple-700 border-purple-200';
      case 'service': return 'bg-amber-100 text-amber-700 border-amber-200';
      default: return 'bg-neutral-100 text-neutral-700 border-neutral-200';
    }
  };

  return (
    <div className="flex h-full">
      {/* Email List */}
      <div className="w-96 border-r border-neutral-200 bg-white flex flex-col">
        {/* Header */}
        <div className="p-4 border-b border-neutral-200">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-neutral-900">Inbox</h2>
            <Badge variant="outline" className="bg-blue-50 text-blue-700 border-blue-200">
              {unreadCount} new
            </Badge>
          </div>

          {/* Search */}
          <div className="relative mb-4">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-neutral-400" />
            <Input
              placeholder="Search emails..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-10 pr-10"
            />
            {searchQuery && (
              <button
                onClick={() => setSearchQuery('')}
                className="absolute right-3 top-1/2 transform -translate-y-1/2 text-neutral-400 hover:text-neutral-600"
              >
                <X className="w-4 h-4" />
              </button>
            )}
          </div>

          {/* Filters */}
          <div className="flex gap-2">
            <Button 
              variant={filter === 'all' ? 'default' : 'outline'} 
              size="sm"
              onClick={() => setFilter('all')}
            >
              All
            </Button>
            <Button 
              variant={filter === 'unread' ? 'default' : 'outline'} 
              size="sm"
              onClick={() => setFilter('unread')}
            >
              Unread
            </Button>
            <Button 
              variant={filter === 'starred' ? 'default' : 'outline'} 
              size="sm"
              onClick={() => setFilter('starred')}
            >
              <Star className="w-4 h-4" />
            </Button>
          </div>
        </div>

        {/* Email List */}
        <div className="flex-1 overflow-auto">
          {filteredEmails.length > 0 ? (
            filteredEmails.map((email) => (
              <div
                key={email.id}
                onClick={() => handleEmailClick(email)}
                className={`p-4 border-b border-neutral-100 cursor-pointer hover:bg-neutral-50 transition-colors ${
                  selectedEmail?.id === email.id ? 'bg-blue-50' : ''
                } ${!email.isRead ? 'bg-blue-50/30' : ''}`}
              >
                <div className="flex items-start gap-3">
                  <Avatar className="w-10 h-10 flex-shrink-0">
                    <AvatarFallback className="bg-blue-100 text-blue-700">
                      {email.fromInitials}
                    </AvatarFallback>
                  </Avatar>

                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 mb-1">
                      <p className={`text-sm truncate ${!email.isRead ? 'text-neutral-900' : 'text-neutral-700'}`}>
                        {email.from}
                      </p>
                      {!email.isRead && (
                        <div className="w-2 h-2 rounded-full bg-blue-600 flex-shrink-0"></div>
                      )}
                    </div>
                    <p className={`text-sm truncate mb-1 ${!email.isRead ? 'text-neutral-900' : 'text-neutral-700'}`}>
                      {email.subject}
                    </p>
                    <p className="text-xs text-neutral-600 truncate mb-2">
                      {email.preview}
                    </p>
                    <div className="flex items-center gap-2">
                      <p className="text-xs text-neutral-500">{email.timestamp}</p>
                      {email.hasAttachment && (
                        <Paperclip className="w-3 h-3 text-neutral-400" />
                      )}
                      <Badge variant="outline" className={`text-xs ${getCategoryColor(email.category)}`}>
                        {email.category}
                      </Badge>
                    </div>
                  </div>

                  <button
                    onClick={(e) => handleStarToggle(email.id, e)}
                    className="flex-shrink-0 text-neutral-400 hover:text-amber-500 transition-colors"
                  >
                    <Star 
                      className={`w-4 h-4 ${email.isStarred ? 'fill-amber-500 text-amber-500' : ''}`}
                    />
                  </button>
                </div>
              </div>
            ))
          ) : (
            <div className="flex flex-col items-center justify-center py-12 px-4">
              <Mail className="w-12 h-12 text-neutral-300 mb-3" />
              <p className="text-neutral-600 text-center">No emails found</p>
            </div>
          )}
        </div>
      </div>

      {/* Email Detail */}
      <div className="flex-1 flex flex-col bg-white">
        {selectedEmail ? (
          <>
            {/* Email Header */}
            <div className="p-6 border-b border-neutral-200">
              <div className="flex items-start justify-between mb-4">
                <div className="flex-1">
                  <h2 className="text-neutral-900 mb-2">{selectedEmail.subject}</h2>
                  <div className="flex items-center gap-3">
                    <Avatar className="w-10 h-10">
                      <AvatarFallback className="bg-blue-100 text-blue-700">
                        {selectedEmail.fromInitials}
                      </AvatarFallback>
                    </Avatar>
                    <div>
                      <p className="text-sm text-neutral-900">{selectedEmail.from}</p>
                      <p className="text-xs text-neutral-500">{selectedEmail.timestamp}</p>
                    </div>
                  </div>
                </div>
                <div className="flex gap-2">
                  <Button variant="outline" size="icon">
                    <Star className={selectedEmail.isStarred ? 'fill-amber-500 text-amber-500' : ''} />
                  </Button>
                  <Button variant="outline" size="icon">
                    <Archive className="w-4 h-4" />
                  </Button>
                  <Button variant="outline" size="icon">
                    <Trash2 className="w-4 h-4" />
                  </Button>
                  <Button variant="outline" size="icon">
                    <MoreVertical className="w-4 h-4" />
                  </Button>
                </div>
              </div>

              <div className="flex gap-2">
                <Badge variant="outline" className={getCategoryColor(selectedEmail.category)}>
                  {selectedEmail.category}
                </Badge>
                {selectedEmail.hasAttachment && (
                  <Badge variant="outline" className="bg-neutral-50 text-neutral-700 border-neutral-200">
                    <Paperclip className="w-3 h-3 mr-1" />
                    Attachment
                  </Badge>
                )}
              </div>
            </div>

            {/* Email Body */}
            <div className="flex-1 overflow-auto p-6">
              <div className="max-w-3xl">
                <div className="whitespace-pre-wrap text-neutral-700 mb-6">
                  {selectedEmail.body}
                </div>

                {selectedEmail.hasAttachment && (
                  <Card className="border-neutral-200 mb-6">
                    <CardContent className="p-4">
                      <p className="text-sm text-neutral-700 mb-3">Attachments</p>
                      <div className="flex items-center gap-3 p-3 bg-neutral-50 rounded border border-neutral-200">
                        <Paperclip className="w-4 h-4 text-neutral-600" />
                        <div className="flex-1">
                          <p className="text-sm text-neutral-900">Proposal_v3_Lakeview.pdf</p>
                          <p className="text-xs text-neutral-500">2.4 MB</p>
                        </div>
                        <Button variant="outline" size="sm">Download</Button>
                      </div>
                    </CardContent>
                  </Card>
                )}

                {!isReplying && (
                  <div className="flex gap-2">
                    <Button onClick={() => setIsReplying(true)}>
                      <Reply className="w-4 h-4 mr-2" />
                      Reply
                    </Button>
                    <Button variant="outline">
                      <Forward className="w-4 h-4 mr-2" />
                      Forward
                    </Button>
                  </div>
                )}

                {isReplying && (
                  <Card className="border-neutral-200 mt-6">
                    <CardContent className="p-4">
                      <div className="flex items-center justify-between mb-4">
                        <p className="text-sm text-neutral-900">Reply to {selectedEmail.from}</p>
                        <Button variant="ghost" size="sm" onClick={() => setIsReplying(false)}>
                          <X className="w-4 h-4" />
                        </Button>
                      </div>
                      <Textarea 
                        placeholder="Type your reply..."
                        value={replyText}
                        onChange={(e) => setReplyText(e.target.value)}
                        className="min-h-32 mb-4"
                      />
                      <div className="flex justify-between">
                        <Button variant="outline" size="icon">
                          <Paperclip className="w-4 h-4" />
                        </Button>
                        <div className="flex gap-2">
                          <Button variant="outline" onClick={() => setIsReplying(false)}>
                            Cancel
                          </Button>
                          <Button>
                            <Send className="w-4 h-4 mr-2" />
                            Send Reply
                          </Button>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                )}
              </div>
            </div>
          </>
        ) : (
          <div className="flex-1 flex items-center justify-center">
            <div className="text-center">
              <Mail className="w-16 h-16 text-neutral-300 mx-auto mb-4" />
              <p className="text-neutral-600">Select an email to read</p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
