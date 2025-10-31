import { useState } from 'react';
import { Calendar, Check, Clock, MessageCircle, Camera, Sparkles, Users } from 'lucide-react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { Progress } from './ui/progress';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from './ui/dialog';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';
import { Checkbox } from './ui/checkbox';
import { Label } from './ui/label';

export function ScheduleTimeline() {
  const [showScheduleDialog, setShowScheduleDialog] = useState(false);
  const [checklist, setChecklist] = useState([
    { id: '1', label: 'Clear access to equipment rack area', checked: false },
    { id: '2', label: 'Have Wi-Fi password available', checked: false },
    { id: '3', label: 'Ensure power outlets are accessible', checked: false },
    { id: '4', label: 'Keep pets in separate area', checked: false },
  ]);

  const nextVisit = {
    date: 'Tuesday, Dec 3',
    time: '9:00 AM - 3:00 PM',
    crew: [
      { name: 'Mike Rodriguez', role: 'Lead Technician' },
      { name: 'Jamie Lin', role: 'Installation Tech' },
      { name: 'Alex Kumar', role: 'Installation Tech' },
    ],
    purpose: 'Lighting fixture installation and LED strip setup',
  };

  const milestones = [
    {
      id: '1',
      title: 'Initial Planning & Design',
      description: 'System design and equipment selection',
      status: 'completed',
      date: 'Oct 15 - Oct 25',
      completedDate: 'Oct 24, 2025',
      progress: 100,
      tasks: [
        { name: 'Site survey', status: 'completed' },
        { name: 'System design', status: 'completed' },
        { name: 'Proposal approved', status: 'completed' }
      ]
    },
    {
      id: '2',
      title: 'Pre-wire & Rough-in',
      description: 'Cable installation and infrastructure',
      status: 'completed',
      date: 'Nov 1 - Nov 20',
      completedDate: 'Nov 20, 2025',
      progress: 100,
      tasks: [
        { name: 'Cable runs', status: 'completed' },
        { name: 'Equipment mounting', status: 'completed' },
        { name: 'Inspection passed', status: 'completed' }
      ],
      photos: 3
    },
    {
      id: '3',
      title: 'Equipment Installation',
      description: 'Install all AV, lighting, and control equipment',
      status: 'in-progress',
      date: 'Dec 3 - Dec 14',
      progress: 45,
      tasks: [
        { name: 'Audio speakers installed', status: 'completed' },
        { name: 'Lighting fixtures', status: 'in-progress' },
        { name: 'Network equipment', status: 'pending' },
        { name: 'Control panels', status: 'pending' }
      ],
      nextVisit: 'Dec 3, 9:00 AM'
    },
    {
      id: '4',
      title: 'System Programming',
      description: 'Configure and program all systems',
      status: 'pending',
      date: 'Dec 15 - Dec 18',
      progress: 0,
      tasks: [
        { name: 'Control4 programming', status: 'pending' },
        { name: 'Lighting scenes', status: 'pending' },
        { name: 'Audio zone setup', status: 'pending' }
      ]
    },
    {
      id: '5',
      title: 'Testing & Training',
      description: 'System testing and client training',
      status: 'pending',
      date: 'Dec 19 - Dec 20',
      progress: 0,
      tasks: [
        { name: 'Full system test', status: 'pending' },
        { name: 'Client training', status: 'pending' },
        { name: 'Documentation', status: 'pending' }
      ]
    }
  ];

  const upcomingVisits = [
    {
      date: 'Dec 3, 2025',
      time: '9:00 AM - 3:00 PM',
      team: 'Installation Team (3 techs)',
      purpose: 'Lighting fixture installation',
      contact: 'Sarah Chen'
    },
    {
      date: 'Dec 10, 2025',
      time: '10:00 AM - 4:00 PM',
      team: 'Installation Team (2 techs)',
      purpose: 'Network and control equipment',
      contact: 'Mike Rodriguez'
    }
  ];

  return (
    <div className="p-6 lg:p-8 max-w-7xl mx-auto">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-neutral-900 mb-2">Schedule</h1>
        <p className="text-neutral-600">Next visit and project timeline</p>
      </div>

      {/* Next Visit Card - Primary Focus */}
      <Card className="mb-8 border-blue-300 bg-gradient-to-r from-blue-50 to-white border-2">
        <CardHeader>
          <CardTitle>Next Visit</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="flex items-start gap-4 mb-6">
            <div className="w-12 h-12 rounded-full bg-blue-100 flex items-center justify-center flex-shrink-0">
              <Calendar className="w-6 h-6 text-blue-600" />
            </div>
            <div className="flex-1">
              <p className="text-lg text-neutral-900 mb-1">{nextVisit.date}</p>
              <p className="text-sm text-neutral-600 mb-3">{nextVisit.time}</p>
              <p className="text-sm text-neutral-700 mb-4">{nextVisit.purpose}</p>
              
              {/* Crew Members */}
              <div className="mb-4">
                <p className="text-sm text-neutral-600 mb-2">Your crew:</p>
                <div className="flex flex-wrap gap-2">
                  {nextVisit.crew.map((member, idx) => (
                    <div key={idx} className="flex items-center gap-2 px-3 py-2 bg-white border border-neutral-200 rounded-lg">
                      <div className="w-8 h-8 rounded-full bg-blue-100 flex items-center justify-center">
                        <Users className="w-4 h-4 text-blue-600" />
                      </div>
                      <div>
                        <p className="text-sm text-neutral-900">{member.name}</p>
                        <p className="text-xs text-neutral-600">{member.role}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Prep Checklist */}
          <div className="mb-6 p-4 bg-blue-50 border border-blue-200 rounded-lg">
            <h4 className="text-sm text-neutral-900 mb-3">Prep Checklist</h4>
            <div className="space-y-2">
              {checklist.map((item) => (
                <div key={item.id} className="flex items-center gap-2">
                  <Checkbox
                    id={item.id}
                    checked={item.checked}
                    onCheckedChange={(checked) => {
                      setChecklist(checklist.map(c => 
                        c.id === item.id ? { ...c, checked: !!checked } : c
                      ));
                    }}
                  />
                  <Label htmlFor={item.id} className="text-sm text-neutral-700 cursor-pointer">
                    {item.label}
                  </Label>
                </div>
              ))}
            </div>
          </div>

          <div className="flex flex-wrap gap-3">
            <Button variant="outline" onClick={() => setShowScheduleDialog(true)}>
              Reschedule Visit
            </Button>
            <Button variant="outline">
              Add to Calendar
            </Button>
            <Button variant="outline">
              Add Note for Crew
            </Button>
          </div>
        </CardContent>
      </Card>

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
                Your project is 68% complete and on schedule. The installation team will arrive Tuesday Dec 3 at 9:00 AM for lighting fixture installation. Estimated project completion is Dec 15, right on target!
              </p>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Collapsible Timeline */}
      <details className="mb-8">
        <summary className="cursor-pointer p-4 bg-white border border-neutral-200 rounded-lg hover:bg-neutral-50 transition-colors">
          <span className="text-sm text-neutral-900">View Full Project Timeline</span>
        </summary>

        <div className="mt-4">
          <Tabs defaultValue="timeline">
            <TabsList className="mb-4">
              <TabsTrigger value="timeline">Milestones</TabsTrigger>
              <TabsTrigger value="upcoming">All Visits</TabsTrigger>
            </TabsList>

            <TabsContent value="timeline">
              <div className="space-y-4">
                {milestones.map((milestone, index) => (
                  <Card key={milestone.id} className={
                    milestone.status === 'in-progress' ? 'border-blue-300' : ''
                  }>
                    <CardContent className="pt-6">
                      <div className="flex items-start gap-4">
                        <div className={`w-12 h-12 rounded-full flex items-center justify-center flex-shrink-0 ${
                          milestone.status === 'completed' ? 'bg-green-100' :
                          milestone.status === 'in-progress' ? 'bg-blue-100' :
                          'bg-neutral-100'
                        }`}>
                          {milestone.status === 'completed' ? (
                            <Check className="w-6 h-6 text-green-600" />
                          ) : (
                            <span className="text-neutral-600">{index + 1}</span>
                          )}
                        </div>
                        <div className="flex-1">
                          <div className="flex items-center gap-3 mb-2">
                            <h3 className="text-base text-neutral-900">{milestone.title}</h3>
                            <Badge variant="outline" className={
                              milestone.status === 'completed' ? 'bg-green-50 text-green-700 border-green-200' :
                              milestone.status === 'in-progress' ? 'bg-blue-50 text-blue-700 border-blue-200' :
                              'bg-neutral-50 text-neutral-600 border-neutral-200'
                            }>
                              {milestone.status === 'completed' ? 'Completed' :
                               milestone.status === 'in-progress' ? 'In Progress' :
                               'Upcoming'}
                            </Badge>
                          </div>
                          <p className="text-sm text-neutral-600 mb-2">{milestone.description}</p>
                          <p className="text-sm text-neutral-600 mb-3">{milestone.date}</p>
                          
                          {milestone.progress > 0 && (
                            <div className="mb-3">
                              <div className="flex items-center justify-between mb-1">
                                <span className="text-xs text-neutral-600">Progress</span>
                                <span className="text-xs text-neutral-900">{milestone.progress}%</span>
                              </div>
                              <Progress value={milestone.progress} className="h-2" />
                            </div>
                          )}

                          {milestone.photos && (
                            <Button size="sm" variant="outline" className="mt-2">
                              <Camera className="w-4 h-4 mr-2" />
                              View Photos ({milestone.photos})
                            </Button>
                          )}
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </TabsContent>

            <TabsContent value="upcoming">
              <div className="space-y-4">
                {upcomingVisits.map((visit, idx) => (
                  <Card key={idx}>
                    <CardContent className="pt-6">
                      <div className="flex items-start gap-4">
                        <div className="w-12 h-12 rounded-full bg-blue-100 flex items-center justify-center flex-shrink-0">
                          <Calendar className="w-6 h-6 text-blue-600" />
                        </div>
                        <div className="flex-1">
                          <p className="text-base text-neutral-900 mb-1">{visit.date}</p>
                          <p className="text-sm text-neutral-600 mb-1">{visit.time}</p>
                          <p className="text-sm text-neutral-700 mb-1">{visit.team}</p>
                          <p className="text-sm text-neutral-600 mb-3">Purpose: {visit.purpose}</p>
                          <div className="flex items-center gap-2">
                            <Button size="sm" variant="outline">
                              Contact {visit.contact}
                            </Button>
                          </div>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </TabsContent>
          </Tabs>
        </div>
      </details>

      {/* Reschedule Dialog */}
      <Dialog open={showScheduleDialog} onOpenChange={setShowScheduleDialog}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Reschedule Visit</DialogTitle>
            <DialogDescription>
              Choose an alternative time or suggest your preferred dates
            </DialogDescription>
          </DialogHeader>
          <div className="space-y-4">
            <Card className="bg-blue-50 border-blue-200">
              <CardContent className="pt-4">
                <div className="flex items-center gap-2 mb-2">
                  <Sparkles className="w-4 h-4 text-blue-600" />
                  <p className="text-sm text-blue-900">AI Suggested Slots</p>
                </div>
                <p className="text-sm text-neutral-700 mb-3">
                  Based on the project schedule, here are the best alternative dates:
                </p>
                <div className="space-y-2">
                  <Button variant="outline" className="w-full justify-start">
                    Nov 30 at 2:00 PM
                  </Button>
                  <Button variant="outline" className="w-full justify-start">
                    Dec 1 at 9:00 AM
                  </Button>
                  <Button variant="outline" className="w-full justify-start">
                    Dec 2 at 1:00 PM
                  </Button>
                </div>
              </CardContent>
            </Card>
            <Button variant="outline" className="w-full">
              Suggest Different Dates
            </Button>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
}
