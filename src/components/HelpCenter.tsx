import { useState } from 'react';
import { MessageCircle, Camera, Video, Zap, Clock, AlertCircle, CheckCircle2, Phone, Mail, Sparkles } from 'lucide-react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { Textarea } from './ui/textarea';
import { Switch } from './ui/switch';
import { Label } from './ui/label';

interface SupportTicket {
  id: string;
  title: string;
  description: string;
  status: 'open' | 'in-progress' | 'resolved';
  created: string;
  slaTime: string;
  slaRemaining: string;
}

const sampleTickets: SupportTicket[] = [
  {
    id: 'TKT-0045',
    title: 'TV not responding to remote',
    description: 'Living room TV stopped responding to Harmony remote',
    status: 'in-progress',
    created: '2 hours ago',
    slaTime: '5:00 PM today',
    slaRemaining: '2h 13m'
  },
  {
    id: 'TKT-0044',
    title: 'Network connectivity issue',
    description: 'Intermittent WiFi in master bedroom',
    status: 'resolved',
    created: 'Yesterday',
    slaTime: 'Met',
    slaRemaining: ''
  },
];

export function HelpCenter() {
  const [showTicketForm, setShowTicketForm] = useState(false);
  const [issueDescription, setIssueDescription] = useState('');
  const [remoteAccessConsent, setRemoteAccessConsent] = useState(false);
  const [showSelfService, setShowSelfService] = useState(false);

  const handleSubmitTicket = () => {
    // In real app, this would create a ticket
    setShowTicketForm(false);
    setIssueDescription('');
    setRemoteAccessConsent(false);
  };

  return (
    <div className="p-6 lg:p-8 max-w-7xl mx-auto">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-neutral-900 mb-2">Help</h1>
        <p className="text-neutral-600">Get assistance with your smart home system</p>
      </div>

      {/* AI Summary */}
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
                I can help diagnose common issues, run remote troubleshooting, or connect you with your support team. Most issues can be resolved in under 5 minutes. For urgent matters, use the "Get Help Now" button below.
              </p>
              <div className="flex flex-wrap gap-2">
                <Button variant="outline" size="sm" className="border-blue-300 text-blue-700 hover:bg-blue-100">
                  Run network test
                </Button>
                <Button variant="outline" size="sm" className="border-blue-300 text-blue-700 hover:bg-blue-100">
                  Restart devices
                </Button>
                <Button variant="outline" size="sm" className="border-blue-300 text-blue-700 hover:bg-blue-100">
                  Contact Sarah (PM)
                </Button>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      {!showTicketForm ? (
        <>
          {/* Primary Get Help Button */}
          <Card className="mb-8 border-blue-300 bg-gradient-to-r from-blue-50 to-white">
            <CardContent className="pt-6">
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="text-base text-neutral-900 mb-1">Need help with something?</h3>
                  <p className="text-sm text-neutral-600">
                    Describe the issue and we'll help you resolve it
                  </p>
                </div>
                <Button 
                  onClick={() => setShowTicketForm(true)}
                  className="bg-blue-600 hover:bg-blue-700"
                >
                  <MessageCircle className="w-4 h-4 mr-2" />
                  Get Help
                </Button>
              </div>
            </CardContent>
          </Card>

          {/* Active Tickets */}
          {sampleTickets.some(t => t.status !== 'resolved') && (
            <div className="mb-8">
              <h2 className="text-lg text-neutral-900 mb-4">Active Support Tickets</h2>
              <div className="space-y-4">
                {sampleTickets
                  .filter(ticket => ticket.status !== 'resolved')
                  .map((ticket) => (
                    <Card key={ticket.id} className="border-amber-200 bg-amber-50/30">
                      <CardContent className="pt-6">
                        <div className="flex items-start justify-between mb-3">
                          <div className="flex-1">
                            <div className="flex items-center gap-2 mb-1">
                              <span className="text-sm text-neutral-900">{ticket.title}</span>
                              <Badge variant="outline" className="bg-amber-100 border-amber-300 text-amber-700 text-xs">
                                {ticket.status === 'in-progress' ? 'In Progress' : 'Open'}
                              </Badge>
                            </div>
                            <p className="text-sm text-neutral-600 mb-2">{ticket.description}</p>
                            <p className="text-xs text-neutral-500">Ticket {ticket.id} • Created {ticket.created}</p>
                          </div>
                        </div>

                        {/* SLA Timer */}
                        <div className="flex items-center gap-4 p-3 bg-white border border-amber-200 rounded-lg mb-4">
                          <Clock className="w-5 h-5 text-amber-600 flex-shrink-0" />
                          <div className="flex-1">
                            <p className="text-sm text-neutral-900 mb-0.5">Response by {ticket.slaTime}</p>
                            <p className="text-xs text-neutral-600">{ticket.slaRemaining} remaining</p>
                          </div>
                          <Button variant="outline" size="sm" className="border-amber-300 text-amber-700 hover:bg-amber-100">
                            Escalate
                          </Button>
                        </div>

                        <div className="flex gap-2">
                          <Button size="sm" variant="outline">
                            View Details
                          </Button>
                          <Button size="sm" variant="outline">
                            Add Update
                          </Button>
                        </div>
                      </CardContent>
                    </Card>
                  ))}
              </div>
            </div>
          )}

          {/* Quick Actions */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
            <Card className="hover:border-blue-300 hover:bg-blue-50/50 transition-all cursor-pointer">
              <CardContent className="pt-6">
                <div className="flex flex-col items-center text-center">
                  <div className="w-12 h-12 rounded-full bg-blue-100 flex items-center justify-center mb-3">
                    <MessageCircle className="w-6 h-6 text-blue-600" />
                  </div>
                  <h3 className="text-sm text-neutral-900 mb-1">Contact Team</h3>
                  <p className="text-xs text-neutral-600">Speak with your project manager</p>
                </div>
              </CardContent>
            </Card>

            <Card className="hover:border-blue-300 hover:bg-blue-50/50 transition-all cursor-pointer">
              <CardContent className="pt-6">
                <div className="flex flex-col items-center text-center">
                  <div className="w-12 h-12 rounded-full bg-blue-100 flex items-center justify-center mb-3">
                    <Zap className="w-6 h-6 text-blue-600" />
                  </div>
                  <h3 className="text-sm text-neutral-900 mb-1">Self-Service</h3>
                  <p className="text-xs text-neutral-600">Restart, reboot, or test devices</p>
                </div>
              </CardContent>
            </Card>

            <Card className="hover:border-blue-300 hover:bg-blue-50/50 transition-all cursor-pointer">
              <CardContent className="pt-6">
                <div className="flex flex-col items-center text-center">
                  <div className="w-12 h-12 rounded-full bg-blue-100 flex items-center justify-center mb-3">
                    <Phone className="w-6 h-6 text-blue-600" />
                  </div>
                  <h3 className="text-sm text-neutral-900 mb-1">Emergency</h3>
                  <p className="text-xs text-neutral-600">24/7 urgent support hotline</p>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Recent Resolved Tickets */}
          {sampleTickets.some(t => t.status === 'resolved') && (
            <div>
              <h2 className="text-lg text-neutral-900 mb-4">Recently Resolved</h2>
              <div className="space-y-3">
                {sampleTickets
                  .filter(ticket => ticket.status === 'resolved')
                  .map((ticket) => (
                    <Card key={ticket.id} className="border-green-200 bg-green-50/30">
                      <CardContent className="pt-4 pb-4">
                        <div className="flex items-start gap-3">
                          <CheckCircle2 className="w-5 h-5 text-green-600 flex-shrink-0 mt-0.5" />
                          <div className="flex-1">
                            <div className="flex items-center justify-between mb-1">
                              <span className="text-sm text-neutral-900">{ticket.title}</span>
                              <span className="text-xs text-neutral-500">Ticket {ticket.id}</span>
                            </div>
                            <p className="text-sm text-neutral-600 mb-1">{ticket.description}</p>
                            <p className="text-xs text-green-700">Resolved {ticket.created}</p>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  ))}
              </div>
            </div>
          )}
        </>
      ) : (
        /* Ticket Creation Form */
        <Card className="max-w-3xl mx-auto">
          <CardHeader>
            <CardTitle>Describe Your Issue</CardTitle>
            <CardDescription>
              Provide details so we can help you quickly
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            {/* Issue Description */}
            <div>
              <Label htmlFor="issue">What's happening?</Label>
              <Textarea
                id="issue"
                placeholder="Example: My living room TV isn't responding to the remote control..."
                value={issueDescription}
                onChange={(e) => setIssueDescription(e.target.value)}
                className="mt-2 min-h-32"
              />
            </div>

            {/* Media Upload */}
            <div>
              <Label>Add photos or videos (optional)</Label>
              <div className="grid grid-cols-3 gap-3 mt-2">
                <Button variant="outline" className="h-24 flex-col">
                  <Camera className="w-6 h-6 mb-2 text-neutral-600" />
                  <span className="text-xs">Take Photo</span>
                </Button>
                <Button variant="outline" className="h-24 flex-col">
                  <Video className="w-6 h-6 mb-2 text-neutral-600" />
                  <span className="text-xs">Record Video</span>
                </Button>
                <Button variant="outline" className="h-24 flex-col">
                  <Camera className="w-6 h-6 mb-2 text-neutral-600" />
                  <span className="text-xs">Upload File</span>
                </Button>
              </div>
            </div>

            {/* AI Triage */}
            {issueDescription.length > 20 && (
              <Card className="border-blue-200 bg-blue-50/50">
                <CardContent className="pt-4">
                  <div className="flex items-start gap-3">
                    <Sparkles className="w-5 h-5 text-blue-600 flex-shrink-0 mt-0.5" />
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-2">
                        <span className="text-sm text-blue-900">AI Diagnosis</span>
                        <Badge variant="outline" className="bg-blue-100 border-blue-300 text-blue-700 text-xs">
                          AI
                        </Badge>
                      </div>
                      <p className="text-sm text-neutral-700 mb-3">
                        This sounds like a remote control pairing issue. I can try a few safe solutions:
                      </p>
                      <Button 
                        variant="outline" 
                        size="sm" 
                        className="border-blue-300 text-blue-700 hover:bg-blue-100"
                        onClick={() => setShowSelfService(true)}
                      >
                        Try Self-Service Fix
                      </Button>
                    </div>
                  </div>
                </CardContent>
              </Card>
            )}

            {/* Self-Service Options */}
            {showSelfService && (
              <Card className="border-green-200 bg-green-50/30">
                <CardContent className="pt-4">
                  <h4 className="text-sm text-neutral-900 mb-3">Suggested fixes:</h4>
                  <div className="space-y-2">
                    <Button variant="outline" className="w-full justify-start" size="sm">
                      <Zap className="w-4 h-4 mr-2" />
                      Re-pair Harmony remote with hub
                    </Button>
                    <Button variant="outline" className="w-full justify-start" size="sm">
                      <Zap className="w-4 h-4 mr-2" />
                      Restart TV and AV receiver
                    </Button>
                    <Button variant="outline" className="w-full justify-start" size="sm">
                      <Zap className="w-4 h-4 mr-2" />
                      Check HDMI-CEC settings
                    </Button>
                  </div>
                  <p className="text-xs text-neutral-600 mt-3">
                    If these don't work, continue to create a support ticket below.
                  </p>
                </CardContent>
              </Card>
            )}

            {/* Remote Access Consent */}
            <Card className="border-amber-200 bg-amber-50/30">
              <CardContent className="pt-4">
                <div className="flex items-start gap-3">
                  <AlertCircle className="w-5 h-5 text-amber-600 flex-shrink-0 mt-0.5" />
                  <div className="flex-1">
                    <h4 className="text-sm text-neutral-900 mb-2">Remote Access (Optional)</h4>
                    <p className="text-sm text-neutral-700 mb-3">
                      Allow our team to remotely diagnose and fix issues for the next 24 hours. All actions will be logged.
                    </p>
                    <div className="flex items-center justify-between p-3 bg-white border border-amber-200 rounded-lg">
                      <div className="flex-1">
                        <Label htmlFor="remote-access" className="text-sm text-neutral-900 cursor-pointer">
                          Enable 24-hour remote access
                        </Label>
                        {remoteAccessConsent && (
                          <p className="text-xs text-neutral-600 mt-1">
                            Access granted until tomorrow at {new Date(Date.now() + 24 * 60 * 60 * 1000).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                          </p>
                        )}
                      </div>
                      <Switch
                        id="remote-access"
                        checked={remoteAccessConsent}
                        onCheckedChange={setRemoteAccessConsent}
                      />
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Actions */}
            <div className="flex gap-3">
              <Button 
                onClick={handleSubmitTicket}
                disabled={issueDescription.length < 10}
                className="flex-1"
              >
                <MessageCircle className="w-4 h-4 mr-2" />
                Create Support Ticket
              </Button>
              <Button 
                variant="outline"
                onClick={() => {
                  setShowTicketForm(false);
                  setIssueDescription('');
                  setRemoteAccessConsent(false);
                }}
              >
                Cancel
              </Button>
            </div>

            <p className="text-xs text-neutral-600 text-center">
              Response time: typically under 2 hours during business hours
            </p>
          </CardContent>
        </Card>
      )}
    </div>
  );
}
