import { useState, useEffect } from 'react';
import { Home, FileText, CreditCard, Calendar, Headphones, FolderOpen, Package, Settings, Mail, MoreHorizontal, Activity, Sparkles, Wrench, FileCheck } from 'lucide-react';
import { Sidebar, SidebarContent, SidebarGroup, SidebarGroupContent, SidebarMenu, SidebarMenuItem, SidebarMenuButton, SidebarProvider, SidebarTrigger, SidebarHeader, SidebarGroupLabel } from './components/ui/sidebar';
import { Separator } from './components/ui/separator';
import { Button } from './components/ui/button';
import { HomeDashboard } from './components/HomeDashboard';
import { ActivityStream } from './components/ActivityStream';
import { ApprovalsView } from './components/ApprovalsView';
import { ScheduleTimeline } from './components/ScheduleTimeline';
import { HelpCenter } from './components/HelpCenter';
import { DigitalBinder } from './components/DigitalBinder';
import { AssetsWarranty } from './components/AssetsWarranty';
import { FloatingAssist } from './components/FloatingAssist';
import { LoginPage } from './components/LoginPage';
import { ProposalStoryDemo } from './components/ProposalStoryDemo';
import { TroubleshootingStoryDemo } from './components/TroubleshootingStoryDemo';

const primaryNavItems = [
  { id: 'home', label: 'Home', icon: Home },
  { id: 'approvals', label: 'Approvals', icon: FileText },
  { id: 'schedule', label: 'Schedule', icon: Calendar },
  { id: 'help', label: 'Help', icon: Headphones },
];

const secondaryNavItems = [
  { id: 'documents', label: 'Documents', icon: FolderOpen },
  { id: 'activity', label: 'Activity', icon: Activity },
  { id: 'assets', label: 'Assets', icon: Package },
  { id: 'settings', label: 'Settings', icon: Settings },
];

function AppContent() {
  const [activeView, setActiveView] = useState('home');

  const renderView = () => {
    switch (activeView) {
      case 'home':
        return <HomeDashboard onNavigate={setActiveView} />;
      case 'activity':
        return <ActivityStream />;
      case 'approvals':
        return <ApprovalsView />;
      case 'schedule':
        return <ScheduleTimeline />;
      case 'help':
        return <HelpCenter />;
      case 'documents':
        return <DigitalBinder />;
      case 'assets':
        return <AssetsWarranty />;
      default:
        return <HomeDashboard onNavigate={setActiveView} />;
    }
  };

  return (
    <SidebarProvider defaultOpen={true}>
      <div className="flex h-screen w-full bg-neutral-50">
          {/* Sidebar Navigation */}
          <Sidebar collapsible="icon" className="border-r border-neutral-200 bg-white">
            <SidebarHeader className="border-b border-neutral-200">
              <div className="flex items-center justify-between p-6">
                <div className="flex-1 min-w-0">
                  <h1 className="text-blue-600 truncate">D-Tools Portal</h1>
                  <p className="text-sm text-neutral-600 mt-1 truncate">Premier Installations</p>
                </div>
              </div>
            </SidebarHeader>
            
            <SidebarContent>
              <SidebarGroup>
                <SidebarGroupContent>
                  <SidebarMenu>
                    {primaryNavItems.map((item) => (
                      <SidebarMenuItem key={item.id}>
                        <SidebarMenuButton
                          onClick={() => setActiveView(item.id)}
                          isActive={activeView === item.id}
                          className="w-full"
                          tooltip={item.label}
                        >
                          <item.icon className="w-5 h-5" />
                          <span>{item.label}</span>
                        </SidebarMenuButton>
                      </SidebarMenuItem>
                    ))}
                  </SidebarMenu>
                </SidebarGroupContent>
              </SidebarGroup>

              <Separator className="my-2" />

              <SidebarGroup>
                <SidebarGroupLabel>More</SidebarGroupLabel>
                <SidebarGroupContent>
                  <SidebarMenu>
                    {secondaryNavItems.map((item) => (
                      <SidebarMenuItem key={item.id}>
                        <SidebarMenuButton
                          onClick={() => setActiveView(item.id)}
                          isActive={activeView === item.id}
                          className="w-full"
                          tooltip={item.label}
                        >
                          <item.icon className="w-5 h-5" />
                          <span>{item.label}</span>
                        </SidebarMenuButton>
                      </SidebarMenuItem>
                    ))}
                  </SidebarMenu>
                </SidebarGroupContent>
              </SidebarGroup>

              <div className="mt-auto p-4 border-t border-neutral-200">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-blue-100 flex items-center justify-center flex-shrink-0">
                    <span className="text-blue-700">JD</span>
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm truncate">John Doe</p>
                    <p className="text-xs text-neutral-600 truncate">john@example.com</p>
                  </div>
                </div>
              </div>
            </SidebarContent>
          </Sidebar>

          {/* Main Content */}
          <main className="flex-1 overflow-auto">
            <div className="h-full">
              {/* Header with Sidebar Toggle */}
              <div className="sticky top-0 z-10 bg-white border-b border-neutral-200 px-6 py-4 flex items-center gap-4">
                <SidebarTrigger />
                <h2 className="text-neutral-900 capitalize">
                  {[...primaryNavItems, ...secondaryNavItems].find(item => item.id === activeView)?.label || 'Home'}
                </h2>
              </div>
              
              {renderView()}
            </div>
          </main>

        {/* Floating AI Assistant */}
        <FloatingAssist section={activeView} />
      </div>
    </SidebarProvider>
  );
}

export default function App() {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [activeDemo, setActiveDemo] = useState<'proposal' | 'troubleshooting' | 'portal'>('proposal');
  
  const renderContent = () => {
    switch (activeDemo) {
      case 'proposal':
        return <ProposalStoryDemo />;
      case 'troubleshooting':
        return <TroubleshootingStoryDemo />;
      case 'portal':
        if (!isAuthenticated) {
          return <LoginPage onLogin={() => setIsAuthenticated(true)} />;
        }
        return <AppContent />;
      default:
        return <ProposalStoryDemo />;
    }
  };

  return (
    <div className="h-screen flex flex-col">
      {/* Demo Picker Bar */}
      <div className="bg-gradient-to-r from-blue-600 to-blue-700 border-b border-blue-800 px-6 py-3 flex items-center justify-between gap-4 flex-shrink-0">
        <div className="flex items-center gap-2">
          <Sparkles className="w-5 h-5 text-blue-200" />
          <span className="text-white">Demo Selector</span>
        </div>
        <div className="flex items-center gap-2">
          <Button
            variant={activeDemo === 'proposal' ? 'secondary' : 'ghost'}
            size="sm"
            onClick={() => setActiveDemo('proposal')}
            className={activeDemo === 'proposal' ? '' : 'text-white hover:bg-blue-600 hover:text-white'}
          >
            <FileCheck className="w-4 h-4 mr-2" />
            Proposal Demo
          </Button>
          <Button
            variant={activeDemo === 'troubleshooting' ? 'secondary' : 'ghost'}
            size="sm"
            onClick={() => setActiveDemo('troubleshooting')}
            className={activeDemo === 'troubleshooting' ? '' : 'text-white hover:bg-blue-600 hover:text-white'}
          >
            <Wrench className="w-4 h-4 mr-2" />
            Troubleshooting Demo
          </Button>
          <Button
            variant={activeDemo === 'portal' ? 'secondary' : 'ghost'}
            size="sm"
            onClick={() => setActiveDemo('portal')}
            className={activeDemo === 'portal' ? '' : 'text-white hover:bg-blue-600 hover:text-white'}
          >
            <Home className="w-4 h-4 mr-2" />
            Full Portal
          </Button>
        </div>
      </div>
      
      {/* Content Area */}
      <div className="flex-1 overflow-hidden">
        {renderContent()}
      </div>
    </div>
  );
}