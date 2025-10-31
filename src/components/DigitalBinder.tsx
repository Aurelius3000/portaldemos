import { useState } from 'react';
import { Search, FileText, Download, Sparkles, Filter, Folder, File } from 'lucide-react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Badge } from './ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';

export function DigitalBinder() {
  const [searchQuery, setSearchQuery] = useState('');

  const documents = [
    {
      id: '1',
      type: 'Manual',
      title: 'Control4 System User Guide',
      category: 'Control System',
      room: 'Whole Home',
      pages: 45,
      date: 'Nov 20, 2025'
    },
    {
      id: '2',
      type: 'Manual',
      title: 'Lutron HomeWorks QS',
      category: 'Lighting',
      room: 'Whole Home',
      pages: 32,
      date: 'Nov 20, 2025'
    },
    {
      id: '3',
      type: 'Manual',
      title: 'Sonos Amp - Outdoor Zone',
      category: 'Audio',
      room: 'Outdoor',
      pages: 18,
      date: 'Nov 15, 2025'
    },
    {
      id: '4',
      type: 'Submittal',
      title: 'Equipment List & Specs',
      category: 'Project',
      room: 'All',
      pages: 12,
      date: 'Oct 25, 2025'
    },
    {
      id: '5',
      type: 'Warranty',
      title: 'System Warranty Certificate',
      category: 'Warranty',
      room: 'Whole Home',
      pages: 4,
      date: 'Nov 20, 2025'
    },
    {
      id: '6',
      type: 'Manual',
      title: 'Marantz AV Receiver',
      category: 'Audio/Video',
      room: 'Theater',
      pages: 68,
      date: 'Nov 18, 2025'
    },
    {
      id: '7',
      type: 'Manual',
      title: 'Nest Thermostat Integration',
      category: 'Climate',
      room: 'Whole Home',
      pages: 15,
      date: 'Nov 10, 2025'
    }
  ];

  const categories = [
    { name: 'All', count: documents.length },
    { name: 'Manuals', count: documents.filter(d => d.type === 'Manual').length },
    { name: 'Submittals', count: documents.filter(d => d.type === 'Submittal').length },
    { name: 'Warranties', count: documents.filter(d => d.type === 'Warranty').length }
  ];

  const rooms = [
    'Whole Home',
    'Theater',
    'Living Room',
    'Kitchen',
    'Master Bedroom',
    'Outdoor'
  ];

  return (
    <div className="p-6 lg:p-8 max-w-7xl mx-auto">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-neutral-900 mb-2">Digital Binder</h1>
        <p className="text-neutral-600">Manuals, submittals, and warranty documents</p>
      </div>

      {/* AI Search */}
      <Card className="mb-8 border-blue-200 bg-blue-50">
        <CardContent className="pt-6">
          <div className="flex items-start gap-4">
            <div className="w-10 h-10 rounded-full bg-blue-600 flex items-center justify-center flex-shrink-0">
              <Sparkles className="w-5 h-5 text-white" />
            </div>
            <div className="flex-1">
              <div className="flex items-center gap-2 mb-3">
                <p className="text-sm text-blue-900">Ask AI about your documents</p>
                <Badge variant="outline" className="bg-blue-100 border-blue-300 text-blue-700">
                  AI
                </Badge>
              </div>
              <Input
                placeholder="Ask how to reset your system, find warranty info, etc..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="mb-3 bg-white"
              />
              <div className="flex flex-wrap gap-2">
                <Button size="sm" variant="outline" className="border-blue-300 text-blue-700 hover:bg-blue-100 text-xs">
                  How do I reset Control4?
                </Button>
                <Button size="sm" variant="outline" className="border-blue-300 text-blue-700 hover:bg-blue-100 text-xs">
                  Outdoor speaker warranty
                </Button>
                <Button size="sm" variant="outline" className="border-blue-300 text-blue-700 hover:bg-blue-100 text-xs">
                  Lutron scene programming
                </Button>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Quick Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-8">
        {categories.map((cat, idx) => (
          <Card key={idx} className="cursor-pointer hover:border-blue-500 transition-colors">
            <CardContent className="pt-6">
              <p className="text-sm text-neutral-600 mb-1">{cat.name}</p>
              <p className="text-neutral-900">{cat.count} documents</p>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Tabs */}
      <Tabs defaultValue="all" className="mb-8">
        <div className="flex items-center justify-between mb-4">
          <TabsList>
            <TabsTrigger value="all">All Documents</TabsTrigger>
            <TabsTrigger value="room">By Room</TabsTrigger>
            <TabsTrigger value="category">By Category</TabsTrigger>
          </TabsList>
          
          <div className="flex gap-2">
            <Button variant="outline" size="sm">
              <Filter className="w-4 h-4 mr-2" />
              Filter
            </Button>
            <Button variant="outline" size="sm">
              <Download className="w-4 h-4 mr-2" />
              Download All
            </Button>
          </div>
        </div>

        <TabsContent value="all" className="mt-6">
          <div className="grid grid-cols-1 gap-3">
            {documents.map((doc) => (
              <Card key={doc.id} className="hover:border-blue-500 transition-colors cursor-pointer">
                <CardContent className="pt-6">
                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 rounded bg-blue-50 flex items-center justify-center flex-shrink-0">
                      <FileText className="w-6 h-6 text-blue-600" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2 mb-2">
                        <h3 className="text-sm text-neutral-900 truncate">{doc.title}</h3>
                        <Badge variant="outline" className="text-xs flex-shrink-0">
                          {doc.type}
                        </Badge>
                      </div>
                      <div className="flex items-center gap-4 text-xs text-neutral-600">
                        <span>{doc.category}</span>
                        <span>•</span>
                        <span>{doc.room}</span>
                        <span>•</span>
                        <span>{doc.pages} pages</span>
                        <span>•</span>
                        <span>{doc.date}</span>
                      </div>
                    </div>
                    <div className="flex gap-2 flex-shrink-0">
                      <Button size="sm" variant="outline">
                        View
                      </Button>
                      <Button size="sm" variant="outline">
                        <Download className="w-4 h-4" />
                      </Button>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </TabsContent>

        <TabsContent value="room" className="mt-6">
          <div className="space-y-6">
            {rooms.map((room) => {
              const roomDocs = documents.filter(d => d.room === room || d.room === 'All');
              return (
                <div key={room}>
                  <div className="flex items-center gap-3 mb-3">
                    <Folder className="w-5 h-5 text-blue-600" />
                    <h3 className="text-neutral-900">{room}</h3>
                    <Badge variant="outline">{roomDocs.length}</Badge>
                  </div>
                  <div className="grid grid-cols-1 gap-2 ml-8">
                    {roomDocs.map((doc) => (
                      <Card key={doc.id} className="hover:border-blue-500 transition-colors cursor-pointer">
                        <CardContent className="pt-4 pb-4">
                          <div className="flex items-center justify-between">
                            <div className="flex items-center gap-3">
                              <File className="w-4 h-4 text-neutral-400" />
                              <span className="text-sm text-neutral-900">{doc.title}</span>
                              <Badge variant="outline" className="text-xs">{doc.type}</Badge>
                            </div>
                            <div className="flex gap-2">
                              <Button size="sm" variant="outline">View</Button>
                              <Button size="sm" variant="outline"><Download className="w-4 h-4" /></Button>
                            </div>
                          </div>
                        </CardContent>
                      </Card>
                    ))}
                  </div>
                </div>
              );
            })}
          </div>
        </TabsContent>

        <TabsContent value="category" className="mt-6">
          <div className="space-y-6">
            {['Control System', 'Lighting', 'Audio', 'Audio/Video', 'Climate', 'Project', 'Warranty'].map((category) => {
              const catDocs = documents.filter(d => d.category === category);
              if (catDocs.length === 0) return null;
              
              return (
                <div key={category}>
                  <div className="flex items-center gap-3 mb-3">
                    <Folder className="w-5 h-5 text-blue-600" />
                    <h3 className="text-neutral-900">{category}</h3>
                    <Badge variant="outline">{catDocs.length}</Badge>
                  </div>
                  <div className="grid grid-cols-1 gap-2 ml-8">
                    {catDocs.map((doc) => (
                      <Card key={doc.id} className="hover:border-blue-500 transition-colors cursor-pointer">
                        <CardContent className="pt-4 pb-4">
                          <div className="flex items-center justify-between">
                            <div className="flex items-center gap-3">
                              <File className="w-4 h-4 text-neutral-400" />
                              <span className="text-sm text-neutral-900">{doc.title}</span>
                              <span className="text-xs text-neutral-500">{doc.room}</span>
                            </div>
                            <div className="flex gap-2">
                              <Button size="sm" variant="outline">View</Button>
                              <Button size="sm" variant="outline"><Download className="w-4 h-4" /></Button>
                            </div>
                          </div>
                        </CardContent>
                      </Card>
                    ))}
                  </div>
                </div>
              );
            })}
          </div>
        </TabsContent>
      </Tabs>

      {/* AI Tips */}
      <Card className="border-blue-200 bg-blue-50">
        <CardHeader>
          <div className="flex items-center gap-2">
            <Sparkles className="w-5 h-5 text-blue-600" />
            <CardTitle className="text-base">AI Document Assistant</CardTitle>
            <Badge variant="outline" className="bg-blue-100 border-blue-300 text-blue-700">AI</Badge>
          </div>
        </CardHeader>
        <CardContent>
          <p className="text-sm text-neutral-700 mb-3">
            I can help you find specific information across all your manuals and documents. Try asking:
          </p>
          <ul className="text-sm text-neutral-700 space-y-1">
            <li>• "How do I create a new lighting scene?"</li>
            <li>• "What's covered under my audio equipment warranty?"</li>
            <li>• "Show me the outdoor speaker manual"</li>
            <li>• "How do I adjust the thermostat schedule?"</li>
          </ul>
        </CardContent>
      </Card>
    </div>
  );
}