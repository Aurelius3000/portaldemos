import { useState } from 'react';
import { FileText, ChevronDown, ChevronUp, DollarSign, Calendar, CheckCircle, Sparkles, AlertCircle } from 'lucide-react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { Separator } from './ui/separator';
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from './ui/collapsible';

interface ChangeOrder {
  id: string;
  version: number;
  title: string;
  delta: number;
  days: number;
  date: string;
  status: 'approved' | 'pending' | 'declined';
}

const changeOrders: ChangeOrder[] = [
  { id: 'CO-003', version: 3, title: 'Enhanced Living Room Lighting', delta: 1850, days: 0, date: 'Nov 28, 2025', status: 'pending' },
  { id: 'CO-002', version: 2, title: 'Outdoor Speaker Upgrade', delta: 650, days: 0, date: 'Nov 15, 2025', status: 'approved' },
  { id: 'CO-001', version: 1, title: 'Original Proposal', delta: 0, days: 0, date: 'Oct 15, 2025', status: 'approved' },
];

export function ApprovalsView() {
  const [selectedVersion, setSelectedVersion] = useState(3);
  const [showLineItems, setShowLineItems] = useState(false);
  const [showTerms, setShowTerms] = useState(false);
  const [showPaymentPlan, setShowPaymentPlan] = useState(false);

  const currentProposal = changeOrders.find(co => co.version === selectedVersion);
  const previousProposal = changeOrders.find(co => co.version === selectedVersion - 1);

  return (
    <div className="p-6 lg:p-8 max-w-7xl mx-auto">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-neutral-900 mb-2">Approvals</h1>
        <p className="text-neutral-600">Review proposals and manage payments</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
        {/* Left: Proposal Versions */}
        <div className="lg:col-span-1">
          <Card>
            <CardHeader>
              <CardTitle className="text-base">Proposal History</CardTitle>
            </CardHeader>
            <CardContent className="p-0">
              <div className="divide-y divide-neutral-100">
                {changeOrders.map((co) => (
                  <button
                    key={co.id}
                    onClick={() => setSelectedVersion(co.version)}
                    className={`w-full p-4 text-left hover:bg-neutral-50 transition-colors ${
                      selectedVersion === co.version ? 'bg-blue-50 border-l-4 border-blue-600' : ''
                    }`}
                  >
                    <div className="flex items-start justify-between mb-1">
                      <span className="text-sm text-neutral-900">v{co.version}</span>
                      {co.status === 'pending' && (
                        <Badge variant="outline" className="bg-amber-50 border-amber-300 text-amber-700 text-xs">
                          Pending
                        </Badge>
                      )}
                      {co.status === 'approved' && (
                        <CheckCircle className="w-4 h-4 text-green-600" />
                      )}
                    </div>
                    <p className="text-xs text-neutral-600 mb-2">{co.title}</p>
                    <p className="text-xs text-neutral-500">{co.date}</p>
                    {co.delta > 0 && (
                      <Badge variant="outline" className="mt-2 bg-blue-50 border-blue-200 text-blue-700 text-xs">
                        +${co.delta.toLocaleString()}
                      </Badge>
                    )}
                  </button>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Center & Right: Proposal Details */}
        <div className="lg:col-span-3 space-y-6">
          {/* AI Summary */}
          <Card className="border-blue-200 bg-blue-50/50">
            <CardContent className="pt-6">
              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-full bg-blue-600 flex items-center justify-center flex-shrink-0">
                  <Sparkles className="w-5 h-5 text-white" />
                </div>
                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-2">
                    <p className="text-sm text-blue-900">D-Tools Assist Summary</p>
                    <Badge variant="outline" className="bg-blue-100 border-blue-300 text-blue-700">
                      AI
                    </Badge>
                  </div>
                  {selectedVersion === 3 ? (
                    <>
                      <p className="text-neutral-700 mb-4">
                        Proposal v3 upgrades your living room lighting from 6 recessed lights to 8 LED strips with Lutron Homeworks scene control. This adds $1,850 but provides better ambiance, energy efficiency, and integration with your existing automation. Total project cost is now $86,850, with completion still on track for Dec 15.
                      </p>
                      {previousProposal && (
                        <div className="mb-4 p-3 bg-white border border-blue-200 rounded-lg">
                          <p className="text-sm text-neutral-700 mb-2">
                            <strong>What changed from v{previousProposal.version}:</strong>
                          </p>
                          <ul className="text-sm text-neutral-600 space-y-1">
                            <li className="flex items-start gap-2">
                              <span className="text-blue-600 mt-0.5">•</span>
                              <span>Added 2x LED strip kits (60ft total) with Lutron dimming</span>
                            </li>
                            <li className="flex items-start gap-2">
                              <span className="text-blue-600 mt-0.5">•</span>
                              <span>Integrated with existing Homeworks QSX processor</span>
                            </li>
                            <li className="flex items-start gap-2">
                              <span className="text-blue-600 mt-0.5">•</span>
                              <span>Programming for 5 new lighting scenes (Movie, Dinner, Party, Reading, All Off)</span>
                            </li>
                          </ul>
                        </div>
                      )}
                    </>
                  ) : (
                    <p className="text-neutral-700 mb-4">
                      This is a previous version of your proposal. It has been {currentProposal?.status === 'approved' ? 'approved' : 'superseded'} by newer changes.
                    </p>
                  )}
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Primary Action */}
          {currentProposal?.status === 'pending' && (
            <Card className="border-amber-200 bg-amber-50/50">
              <CardContent className="pt-6">
                <div className="flex items-start gap-4">
                  <AlertCircle className="w-6 h-6 text-amber-600 flex-shrink-0 mt-1" />
                  <div className="flex-1">
                    <h3 className="text-base text-neutral-900 mb-2">Action Required</h3>
                    <p className="text-sm text-neutral-700 mb-4">
                      Please review and approve this change order to proceed with installation on Dec 3.
                    </p>
                    <div className="flex flex-wrap gap-3">
                      <Button className="bg-blue-600 hover:bg-blue-700">
                        <CheckCircle className="w-4 h-4 mr-2" />
                        Approve & Sign
                      </Button>
                      <Button variant="outline">
                        Request Changes
                      </Button>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          )}

          {/* Summary Details */}
          <Card>
            <CardHeader>
              <CardTitle>Proposal Summary</CardTitle>
              <CardDescription>v{selectedVersion} • {currentProposal?.title}</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div className="p-4 bg-neutral-50 rounded-lg">
                  <div className="flex items-center gap-2 mb-2">
                    <DollarSign className="w-4 h-4 text-neutral-600" />
                    <span className="text-sm text-neutral-600">Total Investment</span>
                  </div>
                  <p className="text-neutral-900">$86,850</p>
                </div>
                <div className="p-4 bg-neutral-50 rounded-lg">
                  <div className="flex items-center gap-2 mb-2">
                    <Calendar className="w-4 h-4 text-neutral-600" />
                    <span className="text-sm text-neutral-600">Timeline</span>
                  </div>
                  <p className="text-neutral-900">6 weeks</p>
                </div>
              </div>

              {selectedVersion === 3 && (
                <div className="p-4 bg-blue-50 border border-blue-200 rounded-lg">
                  <p className="text-sm text-blue-900 mb-1">Change from v2</p>
                  <div className="flex items-center gap-4">
                    <Badge variant="outline" className="bg-blue-100 border-blue-300 text-blue-700">
                      +$1,850
                    </Badge>
                    <span className="text-sm text-neutral-600">Same timeline</span>
                  </div>
                </div>
              )}

              <Separator />

              {/* Collapsible Line Items */}
              <Collapsible open={showLineItems} onOpenChange={setShowLineItems}>
                <CollapsibleTrigger asChild>
                  <Button variant="ghost" className="w-full justify-between">
                    <span className="text-sm">Detailed Line Items</span>
                    {showLineItems ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
                  </Button>
                </CollapsibleTrigger>
                <CollapsibleContent className="mt-4 space-y-3">
                  <div className="flex items-center justify-between py-2 border-b border-neutral-100">
                    <span className="text-sm text-neutral-700">LED Strip Kits (2x 30ft)</span>
                    <span className="text-sm text-neutral-900">$1,200</span>
                  </div>
                  <div className="flex items-center justify-between py-2 border-b border-neutral-100">
                    <span className="text-sm text-neutral-700">Lutron Dimming Modules</span>
                    <span className="text-sm text-neutral-900">$350</span>
                  </div>
                  <div className="flex items-center justify-between py-2 border-b border-neutral-100">
                    <span className="text-sm text-neutral-700">Installation & Programming</span>
                    <span className="text-sm text-neutral-900">$300</span>
                  </div>
                  <div className="flex items-center justify-between pt-2">
                    <span className="text-sm text-neutral-900">Change Order Total</span>
                    <span className="text-sm text-neutral-900">$1,850</span>
                  </div>
                </CollapsibleContent>
              </Collapsible>

              {/* Collapsible Terms */}
              <Collapsible open={showTerms} onOpenChange={setShowTerms}>
                <CollapsibleTrigger asChild>
                  <Button variant="ghost" className="w-full justify-between">
                    <span className="text-sm">Terms & Conditions</span>
                    {showTerms ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
                  </Button>
                </CollapsibleTrigger>
                <CollapsibleContent className="mt-4">
                  <div className="p-4 bg-neutral-50 rounded-lg text-sm text-neutral-700 space-y-2">
                    <p>• Payment is due within 30 days of project completion</p>
                    <p>• All equipment includes standard manufacturer warranty</p>
                    <p>• 90-day labor warranty on installation</p>
                    <p>• Changes after approval may incur additional fees</p>
                  </div>
                </CollapsibleContent>
              </Collapsible>

              {/* Collapsible Payment Plan */}
              <Collapsible open={showPaymentPlan} onOpenChange={setShowPaymentPlan}>
                <CollapsibleTrigger asChild>
                  <Button variant="ghost" className="w-full justify-between">
                    <span className="text-sm">Payment Schedule</span>
                    {showPaymentPlan ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
                  </Button>
                </CollapsibleTrigger>
                <CollapsibleContent className="mt-4 space-y-3">
                  <div className="p-3 bg-green-50 border border-green-200 rounded-lg">
                    <div className="flex items-center justify-between mb-1">
                      <span className="text-sm text-neutral-700">Deposit (40%)</span>
                      <CheckCircle className="w-4 h-4 text-green-600" />
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-sm text-neutral-900">$34,740</span>
                      <span className="text-xs text-green-700">Paid Oct 20</span>
                    </div>
                  </div>
                  <div className="p-3 bg-green-50 border border-green-200 rounded-lg">
                    <div className="flex items-center justify-between mb-1">
                      <span className="text-sm text-neutral-700">Mid-project (40%)</span>
                      <CheckCircle className="w-4 h-4 text-green-600" />
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-sm text-neutral-900">$34,740</span>
                      <span className="text-xs text-green-700">Paid Nov 22</span>
                    </div>
                  </div>
                  <div className="p-3 bg-blue-50 border border-blue-200 rounded-lg">
                    <div className="flex items-center justify-between mb-1">
                      <span className="text-sm text-neutral-700">Final (20% + change orders)</span>
                      <Badge variant="outline" className="bg-blue-100 border-blue-300 text-blue-700 text-xs">
                        Due at completion
                      </Badge>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-sm text-neutral-900">$17,370</span>
                      <span className="text-xs text-neutral-600">Est. Dec 15</span>
                    </div>
                  </div>
                </CollapsibleContent>
              </Collapsible>
            </CardContent>
          </Card>

          {/* Post-Approval Payment (only show if approved) */}
          {currentProposal?.status === 'approved' && (
            <Card className="border-green-200 bg-green-50/50">
              <CardHeader>
                <CardTitle className="text-base flex items-center gap-2">
                  <CheckCircle className="w-5 h-5 text-green-600" />
                  Approved
                </CardTitle>
                <CardDescription>This proposal has been signed and approved</CardDescription>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-neutral-700 mb-4">
                  Thank you for approving this proposal. Your next payment of $17,370 will be due at project completion (estimated Dec 15).
                </p>
                <Button variant="outline" size="sm">
                  Download Signed Copy
                </Button>
              </CardContent>
            </Card>
          )}
        </div>
      </div>
    </div>
  );
}
