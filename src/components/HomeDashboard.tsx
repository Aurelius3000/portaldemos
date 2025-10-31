import { ArrowRight, Clock, DollarSign, CheckCircle, AlertCircle, TrendingUp, Mail, ExternalLink, FileText } from 'lucide-react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Progress } from './ui/progress';
import { Badge } from './ui/badge';

interface HomeDashboardProps {
  onNavigate?: (view: string) => void;
}

export function HomeDashboard({ onNavigate }: HomeDashboardProps) {
  return (
    <div className="p-6 lg:p-8 max-w-7xl mx-auto">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-neutral-900 mb-2">Welcome back, John</h1>
        <p className="text-neutral-600">Lakeview Residence Project</p>
      </div>

      {/* My Next Step Card - Primary Focus */}
      <Card className="mb-8 border-blue-300 bg-gradient-to-r from-blue-50 to-white border-2">
        <CardHeader>
          <div className="flex items-center justify-between">
            <CardTitle>My Next Step</CardTitle>
            <Badge variant="outline" className="bg-amber-50 border-amber-300 text-amber-700">
              Action Required
            </Badge>
          </div>
        </CardHeader>
        <CardContent>
          <div className="flex items-start gap-4 mb-6">
            <div className="w-12 h-12 rounded-full bg-amber-100 flex items-center justify-center flex-shrink-0">
              <FileText className="w-6 h-6 text-amber-600" />
            </div>
            <div className="flex-1">
              <h3 className="text-base text-neutral-900 mb-2">Approve Lighting Change Order</h3>
              <p className="text-sm text-neutral-600 mb-4">
                Review the enhanced living room lighting proposal (v3) to proceed with installation on Dec 3. This upgrade adds LED strips with Lutron scene control for $1,850.
              </p>
            </div>
          </div>
          <Button 
            className="w-full md:w-auto bg-blue-600 hover:bg-blue-700"
            onClick={() => onNavigate?.('approvals')}
          >
            <CheckCircle className="w-4 h-4 mr-2" />
            Approve & Sign
          </Button>
        </CardContent>
      </Card>

      {/* Quick Status Chips */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
        <Card className="hover:border-blue-300 transition-colors cursor-pointer" onClick={() => onNavigate?.('schedule')}>
          <CardContent className="pt-6">
            <div className="flex items-center gap-3 mb-2">
              <Clock className="w-5 h-5 text-blue-600" />
              <span className="text-sm text-neutral-600">Next Visit</span>
            </div>
            <p className="text-neutral-900">Tuesday, Dec 3</p>
            <p className="text-sm text-neutral-600">9:00 AM • Lighting install</p>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center gap-3 mb-2">
              <TrendingUp className="w-5 h-5 text-blue-600" />
              <span className="text-sm text-neutral-600">Project Progress</span>
            </div>
            <p className="text-neutral-900">68% Complete</p>
            <p className="text-sm text-neutral-600">On track for Dec 15</p>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center gap-3 mb-2">
              <Mail className="w-5 h-5 text-blue-600" />
              <span className="text-sm text-neutral-600">Latest Update</span>
            </div>
            <p className="text-neutral-900">Proposal v3 Ready</p>
            <p className="text-sm text-neutral-600">2 hours ago • Sarah Chen</p>
          </CardContent>
        </Card>
      </div>

      {/* AI Overview - Collapsible */}
      <Card className="mb-8 border-blue-200 bg-blue-50/50">
        <CardContent className="pt-6">
          <div className="flex items-start gap-4">
            <div className="w-10 h-10 rounded-full bg-blue-600 flex items-center justify-center flex-shrink-0">
              <span className="text-sm text-white">✳️</span>
            </div>
            <div className="flex-1">
              <div className="flex items-center gap-2 mb-2">
                <p className="text-sm text-blue-900">D-Tools Assist</p>
                <Badge variant="outline" className="bg-blue-100 border-blue-300 text-blue-700">
                  AI
                </Badge>
              </div>
              <p className="text-neutral-700 mb-4">
                This week your team completed pre-wire and rough-in inspection. Next up: lighting controller setup and fixture installation scheduled for Dec 3-5. Your project is 68% complete and on track for Dec 15 finish.
              </p>
              <Button variant="outline" size="sm" className="border-blue-300 text-blue-700 hover:bg-blue-100">
                What's next?
                <ArrowRight className="w-4 h-4 ml-2" />
              </Button>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Collapsible Details */}
      <details className="mb-8">
        <summary className="cursor-pointer p-4 bg-white border border-neutral-200 rounded-lg hover:bg-neutral-50 transition-colors">
          <span className="text-sm text-neutral-900">View Progress Details</span>
        </summary>
        <Card className="mt-4">
          <CardHeader>
            <CardTitle>Project Progress</CardTitle>
            <CardDescription>Lakeview Residence Smart Home Integration</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="flex items-center gap-6 mb-6">
              <div className="relative w-32 h-32">
                <svg className="w-32 h-32 transform -rotate-90">
                  <circle
                    cx="64"
                    cy="64"
                    r="56"
                    stroke="#e5e7eb"
                    strokeWidth="12"
                    fill="none"
                  />
                  <circle
                    cx="64"
                    cy="64"
                    r="56"
                    stroke="#3b82f6"
                    strokeWidth="12"
                    fill="none"
                    strokeDasharray={`${2 * Math.PI * 56 * 0.68} ${2 * Math.PI * 56}`}
                    strokeLinecap="round"
                  />
                </svg>
                <div className="absolute inset-0 flex items-center justify-center">
                  <span className="text-neutral-900">68%</span>
                </div>
              </div>
              <div className="flex-1">
                <div className="space-y-3">
                  <div>
                    <div className="flex items-center justify-between mb-1">
                      <span className="text-sm text-neutral-700">Installation</span>
                      <span className="text-sm text-neutral-600">75%</span>
                    </div>
                    <Progress value={75} className="h-2" />
                  </div>
                  <div>
                    <div className="flex items-center justify-between mb-1">
                      <span className="text-sm text-neutral-700">Configuration</span>
                      <span className="text-sm text-neutral-600">45%</span>
                    </div>
                    <Progress value={45} className="h-2" />
                  </div>
                  <div>
                    <div className="flex items-center justify-between mb-1">
                      <span className="text-sm text-neutral-700">Testing & Training</span>
                      <span className="text-sm text-neutral-600">20%</span>
                    </div>
                    <Progress value={20} className="h-2" />
                  </div>
                </div>
              </div>
            </div>
            <div className="flex items-center gap-2 text-sm">
              <Badge variant="outline" className="bg-green-50 border-green-200 text-green-700">
                In Progress
              </Badge>
              <span className="text-neutral-600">Estimated completion: Dec 15, 2025</span>
            </div>
          </CardContent>
        </Card>
      </details>

      {/* Recent Activity */}
      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <CardTitle>Recent Activity</CardTitle>
            <Button 
              variant="ghost" 
              size="sm"
              onClick={() => onNavigate?.('activity')}
            >
              View All
            </Button>
          </div>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            <div className="flex items-start gap-3 pb-4 border-b border-neutral-100">
              <div className="w-2 h-2 rounded-full bg-green-500 mt-2"></div>
              <div className="flex-1">
                <p className="text-sm text-neutral-900">Pre-wire inspection passed</p>
                <p className="text-xs text-neutral-500">2 hours ago • System update</p>
              </div>
            </div>
            <div className="flex items-start gap-3 pb-4 border-b border-neutral-100">
              <div className="w-2 h-2 rounded-full bg-blue-500 mt-2"></div>
              <div className="flex-1">
                <p className="text-sm text-neutral-900">Sarah uploaded installation photos</p>
                <p className="text-xs text-neutral-500">5 hours ago • Sarah Chen, PM</p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <div className="w-2 h-2 rounded-full bg-blue-500 mt-2"></div>
              <div className="flex-1">
                <p className="text-sm text-neutral-900">Payment received - Thank you!</p>
                <p className="text-xs text-neutral-500">Yesterday • System update</p>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}