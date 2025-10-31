import { useState } from 'react';
import { FileText, Download, Check, MessageCircle, Sparkles, DollarSign } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { Separator } from './ui/separator';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from './ui/dialog';
import { Input } from './ui/input';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';

export function ProposalReview() {
  const [selectedProposal, setSelectedProposal] = useState<string | null>('proposal-3');
  const [showSignDialog, setShowSignDialog] = useState(false);
  const [showPaymentDialog, setShowPaymentDialog] = useState(false);
  const [signature, setSignature] = useState('');

  const proposals = [
    {
      id: 'proposal-3',
      version: 'v3',
      title: 'Lakeview Residence - Revised Lighting',
      date: '2 hours ago',
      status: 'pending',
      total: 85000,
      changes: '+$1,850 from v2'
    },
    {
      id: 'proposal-2',
      version: 'v2',
      title: 'Lakeview Residence - Updated',
      date: '1 week ago',
      status: 'superseded',
      total: 83150
    },
    {
      id: 'proposal-1',
      version: 'v1',
      title: 'Lakeview Residence - Initial',
      date: '2 weeks ago',
      status: 'approved',
      total: 80000
    }
  ];

  const lineItems = [
    { category: 'Audio/Video', description: 'Whole-home audio system (8 zones)', amount: 24500 },
    { category: 'Lighting Control', description: 'Lutron HomeWorks QS with scenes', amount: 18750, highlight: true },
    { category: 'Climate Control', description: 'Smart thermostat integration (4 zones)', amount: 8200 },
    { category: 'Security', description: 'IP camera system (12 cameras)', amount: 15600 },
    { category: 'Network', description: 'Enterprise WiFi and structured cabling', amount: 9450 },
    { category: 'Integration', description: 'Control4 system programming', amount: 5500 },
    { category: 'Installation', description: 'Labor and project management', amount: 3000 }
  ];

  const handleSign = () => {
    setShowSignDialog(false);
    setShowPaymentDialog(true);
  };

  return (
    <div className="flex h-full">
      {/* Left: Proposal List */}
      <div className="w-80 border-r border-neutral-200 bg-white p-6 overflow-auto">
        <h2 className="text-neutral-900 mb-4">Proposals</h2>
        
        <div className="space-y-3">
          {proposals.map((proposal) => (
            <Card
              key={proposal.id}
              className={`cursor-pointer transition-all ${
                selectedProposal === proposal.id
                  ? 'border-blue-500 bg-blue-50'
                  : 'hover:border-neutral-300'
              }`}
              onClick={() => setSelectedProposal(proposal.id)}
            >
              <CardContent className="pt-4">
                <div className="flex items-start justify-between mb-2">
                  <Badge variant="outline" className={
                    proposal.status === 'pending' ? 'bg-amber-50 text-amber-700 border-amber-200' :
                    proposal.status === 'approved' ? 'bg-green-50 text-green-700 border-green-200' :
                    'bg-neutral-50 text-neutral-600 border-neutral-200'
                  }>
                    {proposal.status}
                  </Badge>
                  <span className="text-xs text-neutral-500">{proposal.version}</span>
                </div>
                <p className="text-sm text-neutral-900 mb-1">{proposal.title}</p>
                <p className="text-xs text-neutral-600 mb-2">{proposal.date}</p>
                <div className="flex items-center justify-between">
                  <span className="text-sm text-neutral-900">
                    ${proposal.total.toLocaleString()}
                  </span>
                  {proposal.changes && (
                    <span className="text-xs text-amber-600">{proposal.changes}</span>
                  )}
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        <Button variant="outline" className="w-full mt-4">
          <Download className="w-4 h-4 mr-2" />
          Download All
        </Button>
      </div>

      {/* Center: Document Viewer */}
      <div className="flex-1 overflow-auto">
        <div className="max-w-4xl mx-auto p-8">
          {/* Header */}
          <div className="mb-8">
            <div className="flex items-center justify-between mb-4">
              <div>
                <h1 className="text-neutral-900 mb-2">Lakeview Residence - Revised Lighting</h1>
                <p className="text-neutral-600">Proposal v3 • Created 2 hours ago by Sarah Chen</p>
              </div>
              <Badge className="bg-amber-100 text-amber-700 border-amber-300">
                Pending Approval
              </Badge>
            </div>
            <Separator />
          </div>

          {/* AI Summary */}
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
              <p className="text-sm text-neutral-700 mb-4">
                This proposal updates your lighting system from basic recessed lighting to professional-grade LED strips with Lutron scene control. Key changes:
              </p>
              <ul className="text-sm text-neutral-700 space-y-2 mb-4">
                <li>• Living room: 8 LED strips replace 6 recessed lights</li>
                <li>• Added Lutron HomeWorks QS scene controller (+$2,400)</li>
                <li>• Removed basic dimmer switches (-$550)</li>
                <li>• Net increase: +$1,850 (total now $85,000)</li>
              </ul>
              <p className="text-sm text-blue-900">
                Benefits: Better ambiance, flexible scenes (movie, dinner, party), voice control integration.
              </p>
            </CardContent>
          </Card>

          {/* Tabs */}
          <Tabs defaultValue="items" className="mb-8">
            <TabsList>
              <TabsTrigger value="items">Line Items</TabsTrigger>
              <TabsTrigger value="terms">Terms</TabsTrigger>
              <TabsTrigger value="schedule">Schedule</TabsTrigger>
            </TabsList>

            <TabsContent value="items" className="mt-6">
              <Card>
                <CardHeader>
                  <CardTitle>Project Line Items</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {lineItems.map((item, idx) => (
                      <div
                        key={idx}
                        className={`flex items-start justify-between p-4 rounded-lg ${
                          item.highlight ? 'bg-amber-50 border border-amber-200' : 'bg-neutral-50'
                        }`}
                      >
                        <div className="flex-1">
                          <div className="flex items-center gap-2 mb-1">
                            <p className="text-sm text-neutral-900">{item.category}</p>
                            {item.highlight && (
                              <Badge variant="outline" className="bg-amber-100 text-amber-700 border-amber-300 text-xs">
                                Updated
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
                      <span>$85,000</span>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="terms" className="mt-6">
              <Card>
                <CardContent className="pt-6">
                  <div className="space-y-4 text-sm text-neutral-700">
                    <div>
                      <p className="text-neutral-900 mb-2">Payment Schedule</p>
                      <ul className="space-y-1 ml-4">
                        <li>• 50% deposit: $42,500 (paid)</li>
                        <li>• 30% at rough-in: $25,500 (paid)</li>
                        <li>• 20% at completion: $17,000 (due at finish)</li>
                      </ul>
                    </div>
                    <div>
                      <p className="text-neutral-900 mb-2">Warranty</p>
                      <p>2-year parts and labor on all installed equipment. Manufacturer warranties apply beyond this period.</p>
                    </div>
                    <div>
                      <p className="text-neutral-900 mb-2">Timeline</p>
                      <p>Estimated 6 weeks from approval. Weather and material availability may affect schedule.</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="schedule" className="mt-6">
              <Card>
                <CardContent className="pt-6">
                  <div className="space-y-3">
                    <div className="flex items-center gap-3 p-3 bg-green-50 border border-green-200 rounded-lg">
                      <Check className="w-5 h-5 text-green-600" />
                      <div>
                        <p className="text-sm text-neutral-900">Week 1-2: Pre-wire & Rough-in</p>
                        <p className="text-xs text-neutral-600">Completed Nov 20</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-3 p-3 bg-blue-50 border border-blue-200 rounded-lg">
                      <div className="w-5 h-5 rounded-full bg-blue-600 flex items-center justify-center text-white text-xs">2</div>
                      <div>
                        <p className="text-sm text-neutral-900">Week 3-4: Equipment Install</p>
                        <p className="text-xs text-neutral-600">Dec 3-14 (in progress)</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-3 p-3 bg-neutral-50 border border-neutral-200 rounded-lg">
                      <div className="w-5 h-5 rounded-full bg-neutral-300 flex items-center justify-center text-neutral-600 text-xs">3</div>
                      <div>
                        <p className="text-sm text-neutral-900">Week 5-6: Programming & Testing</p>
                        <p className="text-xs text-neutral-600">Dec 15-20 (upcoming)</p>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>
          </Tabs>

          {/* Actions */}
          <div className="flex gap-3">
            <Button 
              onClick={() => setShowSignDialog(true)}
              className="flex-1"
            >
              <Check className="w-4 h-4 mr-2" />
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
        </div>
      </div>

      {/* Sign Dialog */}
      <Dialog open={showSignDialog} onOpenChange={setShowSignDialog}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Approve & Sign Proposal</DialogTitle>
            <DialogDescription>
              By signing, you approve the Lakeview Residence proposal v3 for $85,000
            </DialogDescription>
          </DialogHeader>
          <div className="space-y-4">
            <div>
              <label className="text-sm text-neutral-700 mb-2 block">Type your full name to sign</label>
              <Input
                placeholder="John Doe"
                value={signature}
                onChange={(e) => setSignature(e.target.value)}
              />
            </div>
            <div className="flex gap-2">
              <Button onClick={handleSign} disabled={!signature} className="flex-1">
                Sign & Continue
              </Button>
              <Button variant="outline" onClick={() => setShowSignDialog(false)}>
                Cancel
              </Button>
            </div>
          </div>
        </DialogContent>
      </Dialog>

      {/* Payment Dialog */}
      <Dialog open={showPaymentDialog} onOpenChange={setShowPaymentDialog}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>✅ Proposal Approved!</DialogTitle>
            <DialogDescription>
              Would you like to make a payment now?
            </DialogDescription>
          </DialogHeader>
          <Card className="bg-blue-50 border-blue-200">
            <CardContent className="pt-4">
              <div className="flex items-center gap-2 mb-2">
                <Sparkles className="w-4 h-4 text-blue-600" />
                <p className="text-sm text-blue-900">AI Suggestion</p>
              </div>
              <p className="text-sm text-neutral-700">
                Your next payment of $17,000 is due at project completion (estimated Dec 15). You can pay now or wait until completion.
              </p>
            </CardContent>
          </Card>
          <div className="flex gap-2">
            <Button className="flex-1">
              <DollarSign className="w-4 h-4 mr-2" />
              Pay Now
            </Button>
            <Button variant="outline" onClick={() => setShowPaymentDialog(false)}>
              Pay Later
            </Button>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
}
