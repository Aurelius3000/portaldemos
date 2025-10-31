import { useState } from 'react';
import { Headphones, MessageCircle, Camera, Mic, Send, Sparkles, CheckCircle, Clock, AlertCircle, ArrowRight } from 'lucide-react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { Textarea } from './ui/textarea';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from './ui/dialog';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';

export function ServiceSupport() {
  const [showCreateTicket, setShowCreateTicket] = useState(false);
  const [issueDescription, setIssueDescription] = useState('');
  const [aiDetectedIssue, setAiDetectedIssue] = useState(false);

  const tickets = [
    {
      id: '1',
      title: 'Outdoor amplifier not powering on',
      status: 'resolved',
      priority: 'medium',
      created: '2 days ago',
      resolved: 'Yesterday',
      description: 'The outdoor zone amplifier is not turning on when I select outdoor audio.',
      resolution: 'Tech visited and found loose power connection. Issue resolved.',
      tech: 'Mike Rodriguez'
    },
    {
      id: '2',
      title: 'Living room lighting scene issue',
      status: 'in-progress',
      priority: 'low',
      created: '5 hours ago',
      description: 'Movie scene not dimming lights to the right level.',
      assignedTo: 'Sarah Chen',
      eta: 'Dec 3 during scheduled visit'
    }
  ];

  const handleDescriptionChange = (value: string) => {
    setIssueDescription(value);
    
    // Simulate AI detection
    if (value.toLowerCase().includes('amp') || value.toLowerCase().includes('outdoor')) {
      setAiDetectedIssue(true);
    }
  };

  return (
    <div className="p-6 lg:p-8 max-w-7xl mx-auto">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-neutral-900 mb-2">Service & Support</h1>
        <p className="text-neutral-600">Get help with your smart home system</p>
      </div>

      {/* AI Overview */}
      <Card className="mb-8 border-blue-200 bg-blue-50/50">
        <CardContent className="pt-6">
          <div className="flex items-start gap-4">
            <div className="w-10 h-10 rounded-full bg-blue-600 flex items-center justify-center flex-shrink-0">
              <Sparkles className="w-5 h-5 text-white" />
            </div>
            <div className="flex-1">
              <div className="flex items-center gap-2 mb-2">
                <p className="text-sm text-blue-900">D-Tools Assist</p>
                <Badge variant="outline" className="bg-blue-100 border-blue-300 text-blue-700">
                  AI
                </Badge>
              </div>
              <p className="text-neutral-700 mb-4">
                Your smart home system is performing well. All equipment is under warranty until March 2027. You have 1 active ticket (lighting scene adjustment) scheduled for Dec 3. I can help troubleshoot common issues, access product manuals, or connect you with your support team.
              </p>
              <Button variant="outline" size="sm" className="border-blue-300 text-blue-700 hover:bg-blue-100">
                View warranty details
                <ArrowRight className="w-4 h-4 ml-2" />
              </Button>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Quick Actions */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
        <Card className="cursor-pointer hover:border-blue-500 transition-colors" onClick={() => setShowCreateTicket(true)}>
          <CardContent className="pt-6">
            <div className="flex items-center gap-3 mb-3">
              <div className="w-10 h-10 rounded-full bg-blue-100 flex items-center justify-center">
                <MessageCircle className="w-5 h-5 text-blue-600" />
              </div>
              <p className="text-sm text-neutral-900">Report Issue</p>
            </div>
            <p className="text-xs text-neutral-600">Describe your problem via text, voice, or video</p>
          </CardContent>
        </Card>

        <Card className="cursor-pointer hover:border-blue-500 transition-colors">
          <CardContent className="pt-6">
            <div className="flex items-center gap-3 mb-3">
              <div className="w-10 h-10 rounded-full bg-green-100 flex items-center justify-center">
                <Sparkles className="w-5 h-5 text-green-600" />
              </div>
              <p className="text-sm text-neutral-900">Ask AI</p>
            </div>
            <p className="text-xs text-neutral-600">Get instant answers about your system</p>
          </CardContent>
        </Card>

        <Card className="cursor-pointer hover:border-blue-500 transition-colors">
          <CardContent className="pt-6">
            <div className="flex items-center gap-3 mb-3">
              <div className="w-10 h-10 rounded-full bg-purple-100 flex items-center justify-center">
                <Headphones className="w-5 h-5 text-purple-600" />
              </div>
              <p className="text-sm text-neutral-900">Contact Team</p>
            </div>
            <p className="text-xs text-neutral-600">Speak directly with your support team</p>
          </CardContent>
        </Card>
      </div>

      {/* Support Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-8">
        <Card>
          <CardContent className="pt-6">
            <p className="text-sm text-neutral-600 mb-1">Active Tickets</p>
            <p className="text-neutral-900">1</p>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="pt-6">
            <p className="text-sm text-neutral-600 mb-1">Resolved</p>
            <p className="text-neutral-900">1</p>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="pt-6">
            <p className="text-sm text-neutral-600 mb-1">Avg Response</p>
            <p className="text-neutral-900">2 hours</p>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="pt-6">
            <p className="text-sm text-neutral-600 mb-1">Warranty Status</p>
            <Badge variant="outline" className="bg-green-50 text-green-700 border-green-200">
              Active
            </Badge>
          </CardContent>
        </Card>
      </div>

      {/* Tickets */}
      <Tabs defaultValue="active" className="mb-8">
        <TabsList>
          <TabsTrigger value="active">Active</TabsTrigger>
          <TabsTrigger value="resolved">Resolved</TabsTrigger>
          <TabsTrigger value="all">All</TabsTrigger>
        </TabsList>

        <TabsContent value="active" className="mt-6">
          <div className="space-y-4">
            {tickets.filter(t => t.status === 'in-progress').map(ticket => (
              <Card key={ticket.id} className="border-blue-200">
                <CardHeader>
                  <div className="flex items-start justify-between">
                    <div className="flex-1">
                      <div className="flex items-center gap-3 mb-2">
                        <CardTitle className="text-base">{ticket.title}</CardTitle>
                        <Badge variant="outline" className={
                          ticket.priority === 'high' ? 'bg-red-50 text-red-700 border-red-200' :
                          ticket.priority === 'medium' ? 'bg-amber-50 text-amber-700 border-amber-200' :
                          'bg-blue-50 text-blue-700 border-blue-200'
                        }>
                          {ticket.priority}
                        </Badge>
                      </div>
                      <CardDescription>{ticket.description}</CardDescription>
                    </div>
                    <Badge variant="outline" className="bg-blue-50 text-blue-700 border-blue-200">
                      In Progress
                    </Badge>
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    <div className="flex items-center gap-2 text-sm text-neutral-600">
                      <Clock className="w-4 h-4" />
                      <span>Created {ticket.created}</span>
                    </div>
                    {ticket.assignedTo && (
                      <div className="flex items-center gap-2 text-sm text-neutral-600">
                        <Headphones className="w-4 h-4" />
                        <span>Assigned to {ticket.assignedTo}</span>
                      </div>
                    )}
                    {ticket.eta && (
                      <div className="p-3 bg-blue-50 border border-blue-200 rounded-lg">
                        <p className="text-sm text-blue-900">📅 Scheduled: {ticket.eta}</p>
                      </div>
                    )}
                    <div className="flex gap-2 mt-4">
                      <Button size="sm" variant="outline">
                        <MessageCircle className="w-4 h-4 mr-2" />
                        Add Comment
                      </Button>
                      <Button size="sm" variant="outline">
                        View Thread
                      </Button>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </TabsContent>

        <TabsContent value="resolved" className="mt-6">
          <div className="space-y-4">
            {tickets.filter(t => t.status === 'resolved').map(ticket => (
              <Card key={ticket.id}>
                <CardHeader>
                  <div className="flex items-start justify-between">
                    <div className="flex-1">
                      <div className="flex items-center gap-3 mb-2">
                        <CardTitle className="text-base">{ticket.title}</CardTitle>
                        <Badge variant="outline" className={
                          ticket.priority === 'high' ? 'bg-red-50 text-red-700 border-red-200' :
                          ticket.priority === 'medium' ? 'bg-amber-50 text-amber-700 border-amber-200' :
                          'bg-blue-50 text-blue-700 border-blue-200'
                        }>
                          {ticket.priority}
                        </Badge>
                      </div>
                      <CardDescription>{ticket.description}</CardDescription>
                    </div>
                    <Badge variant="outline" className="bg-green-50 text-green-700 border-green-200">
                      <CheckCircle className="w-3 h-3 mr-1" />
                      Resolved
                    </Badge>
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    <div className="p-3 bg-green-50 border border-green-200 rounded-lg">
                      <p className="text-sm text-neutral-900 mb-1">Resolution</p>
                      <p className="text-sm text-neutral-700">{ticket.resolution}</p>
                      <p className="text-xs text-neutral-600 mt-2">Resolved by {ticket.tech} • {ticket.resolved}</p>
                    </div>
                    <Button size="sm" variant="outline">
                      View Full Thread
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </TabsContent>

        <TabsContent value="all" className="mt-6">
          <div className="space-y-4">
            {tickets.map(ticket => (
              <Card key={ticket.id} className={ticket.status === 'in-progress' ? 'border-blue-200' : ''}>
                <CardHeader>
                  <div className="flex items-start justify-between">
                    <div className="flex-1">
                      <div className="flex items-center gap-3 mb-2">
                        <CardTitle className="text-base">{ticket.title}</CardTitle>
                        <Badge variant="outline" className={
                          ticket.priority === 'high' ? 'bg-red-50 text-red-700 border-red-200' :
                          ticket.priority === 'medium' ? 'bg-amber-50 text-amber-700 border-amber-200' :
                          'bg-blue-50 text-blue-700 border-blue-200'
                        }>
                          {ticket.priority}
                        </Badge>
                      </div>
                      <CardDescription>{ticket.description}</CardDescription>
                      <p className="text-sm text-neutral-600 mt-2">Created {ticket.created}</p>
                    </div>
                    <Badge variant="outline" className={
                      ticket.status === 'resolved' 
                        ? 'bg-green-50 text-green-700 border-green-200'
                        : 'bg-blue-50 text-blue-700 border-blue-200'
                    }>
                      {ticket.status === 'resolved' ? 'Resolved' : 'In Progress'}
                    </Badge>
                  </div>
                </CardHeader>
              </Card>
            ))}
          </div>
        </TabsContent>
      </Tabs>

      {/* Create Ticket Dialog */}
      <Dialog open={showCreateTicket} onOpenChange={setShowCreateTicket}>
        <DialogContent className="max-w-2xl">
          <DialogHeader>
            <DialogTitle>Report an Issue</DialogTitle>
            <DialogDescription>
              Describe the problem you're experiencing. You can type, speak, or record a video.
            </DialogDescription>
          </DialogHeader>

          <div className="space-y-4">
            {/* Input Options */}
            <div className="flex gap-2">
              <Button variant="outline" size="sm">
                <MessageCircle className="w-4 h-4 mr-2" />
                Text
              </Button>
              <Button variant="outline" size="sm">
                <Mic className="w-4 h-4 mr-2" />
                Voice
              </Button>
              <Button variant="outline" size="sm">
                <Camera className="w-4 h-4 mr-2" />
                Video
              </Button>
            </div>

            {/* Description */}
            <div>
              <Textarea
                placeholder="Describe the issue... (e.g., 'The outdoor speakers are not working')"
                value={issueDescription}
                onChange={(e) => handleDescriptionChange(e.target.value)}
                rows={4}
              />
            </div>

            {/* AI Detection */}
            {aiDetectedIssue && (
              <Card className="border-blue-200 bg-blue-50">
                <CardContent className="pt-4">
                  <div className="flex items-start gap-3">
                    <Sparkles className="w-5 h-5 text-blue-600 flex-shrink-0 mt-0.5" />
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-2">
                        <p className="text-sm text-blue-900">AI Assistant</p>
                        <Badge variant="outline" className="bg-blue-100 border-blue-300 text-blue-700 text-xs">
                          AI
                        </Badge>
                      </div>
                      <p className="text-sm text-neutral-700 mb-3">
                        I detected you're having outdoor amplifier issues. Your outdoor amp is under warranty (expires in 8 months). Common solutions:
                      </p>
                      <ul className="text-sm text-neutral-700 space-y-1 mb-3 ml-4">
                        <li>• Check that the amp power is on (green LED)</li>
                        <li>• Verify source is selected in Control4 app</li>
                        <li>• Check volume isn't muted</li>
                      </ul>
                      <p className="text-sm text-blue-900">
                        Would you like to try these steps, or should I create a service ticket?
                      </p>
                    </div>
                  </div>
                  <div className="flex gap-2 mt-4">
                    <Button size="sm" variant="outline" className="border-blue-300 text-blue-700 hover:bg-blue-100">
                      Show me how
                    </Button>
                    <Button size="sm" variant="outline" className="border-blue-300 text-blue-700 hover:bg-blue-100">
                      Create ticket anyway
                    </Button>
                  </div>
                </CardContent>
              </Card>
            )}

            {/* Actions */}
            <div className="flex gap-2">
              <Button className="flex-1" disabled={!issueDescription}>
                <Send className="w-4 h-4 mr-2" />
                Submit Ticket
              </Button>
              <Button variant="outline" onClick={() => {
                setShowCreateTicket(false);
                setIssueDescription('');
                setAiDetectedIssue(false);
              }}>
                Cancel
              </Button>
            </div>

            <p className="text-xs text-center text-neutral-500">
              💡 AI will analyze your issue and may suggest quick fixes before creating a ticket
            </p>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
}