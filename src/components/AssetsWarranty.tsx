import { useState } from 'react';
import { Package, AlertCircle, CheckCircle, TrendingUp, Sparkles, Calendar } from 'lucide-react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from './ui/table';
import { Progress } from './ui/progress';

export function AssetsWarranty() {
  const [showUpgradeDialog, setShowUpgradeDialog] = useState(false);

  const assets = [
    {
      id: '1',
      device: 'Control4 EA-5',
      category: 'Control',
      model: 'C4-EA5',
      serial: 'EA5-0024563',
      room: 'Equipment Rack',
      installed: 'Nov 15, 2025',
      warranty: 'Active',
      warrantyExpiry: 'Nov 15, 2027',
      daysRemaining: 730
    },
    {
      id: '2',
      device: 'Lutron HomeWorks Processor',
      category: 'Lighting',
      model: 'HWI-WPM-4A8S',
      serial: 'LUT-89234',
      room: 'Equipment Rack',
      installed: 'Nov 10, 2025',
      warranty: 'Active',
      warrantyExpiry: 'Nov 10, 2027',
      daysRemaining: 725
    },
    {
      id: '3',
      device: 'Marantz AV7706',
      category: 'Audio/Video',
      model: 'AV7706',
      serial: 'MAR-34567',
      room: 'Theater',
      installed: 'Nov 18, 2025',
      warranty: 'Expiring Soon',
      warrantyExpiry: 'Feb 18, 2026',
      daysRemaining: 90
    },
    {
      id: '4',
      device: 'Sonos Amp (Outdoor)',
      category: 'Audio',
      model: 'SONOS-AMP',
      serial: 'SON-78901',
      room: 'Outdoor',
      installed: 'Nov 12, 2025',
      warranty: 'Active',
      warrantyExpiry: 'Nov 12, 2026',
      daysRemaining: 365
    },
    {
      id: '5',
      device: 'Nest Thermostat',
      category: 'Climate',
      model: 'NEST-T3007ES',
      serial: 'NES-45678',
      room: 'Living Room',
      installed: 'Nov 5, 2025',
      warranty: 'Active',
      warrantyExpiry: 'Nov 5, 2027',
      daysRemaining: 720
    },
    {
      id: '6',
      device: 'Ubiquiti Dream Machine Pro',
      category: 'Network',
      model: 'UDM-PRO',
      serial: 'UBI-12345',
      room: 'Equipment Rack',
      installed: 'Nov 1, 2025',
      warranty: 'Active',
      warrantyExpiry: 'Nov 1, 2026',
      daysRemaining: 350
    }
  ];

  const warrantyStats = {
    total: assets.length,
    active: assets.filter(a => a.warranty === 'Active').length,
    expiringSoon: assets.filter(a => a.warranty === 'Expiring Soon').length,
    expired: 0
  };

  return (
    <div className="p-6 lg:p-8 max-w-7xl mx-auto">
      <div className="flex gap-6">
        <div className="flex-1">
          {/* Header */}
          <div className="mb-8">
            <h1 className="text-neutral-900 mb-2">Assets & Warranty</h1>
            <p className="text-neutral-600">Track your equipment and warranty coverage</p>
          </div>

      {/* AI Alert */}
      <Card className="mb-8 border-amber-200 bg-amber-50">
        <CardContent className="pt-6">
          <div className="flex items-start gap-4">
            <div className="w-10 h-10 rounded-full bg-amber-600 flex items-center justify-center flex-shrink-0">
              <AlertCircle className="w-5 h-5 text-white" />
            </div>
            <div className="flex-1">
              <div className="flex items-center gap-2 mb-2">
                <p className="text-sm text-amber-900">D-Tools Assist</p>
                <Badge variant="outline" className="bg-amber-100 border-amber-300 text-amber-700">
                  AI
                </Badge>
              </div>
              <p className="text-neutral-700 mb-3">
                Your Marantz AV Receiver warranty expires in 3 months (Feb 18, 2026). We have upgrade options available that include extended warranty coverage.
              </p>
              <Button size="sm" variant="outline" className="border-amber-300 text-amber-700 hover:bg-amber-100">
                View Upgrade Options
              </Button>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Warranty Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center gap-3 mb-2">
              <Package className="w-5 h-5 text-blue-600" />
              <p className="text-sm text-neutral-600">Total Assets</p>
            </div>
            <p className="text-neutral-900">{warrantyStats.total} devices</p>
          </CardContent>
        </Card>

        <Card className="bg-green-50 border-green-200">
          <CardContent className="pt-6">
            <div className="flex items-center gap-3 mb-2">
              <CheckCircle className="w-5 h-5 text-green-600" />
              <p className="text-sm text-green-900">Active Warranty</p>
            </div>
            <p className="text-neutral-900">{warrantyStats.active} devices</p>
          </CardContent>
        </Card>

        <Card className="bg-amber-50 border-amber-200">
          <CardContent className="pt-6">
            <div className="flex items-center gap-3 mb-2">
              <AlertCircle className="w-5 h-5 text-amber-600" />
              <p className="text-sm text-amber-900">Expiring Soon</p>
            </div>
            <p className="text-neutral-900">{warrantyStats.expiringSoon} device</p>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center gap-3 mb-2">
              <TrendingUp className="w-5 h-5 text-blue-600" />
              <p className="text-sm text-neutral-600">Avg. Coverage</p>
            </div>
            <p className="text-neutral-900">18 months</p>
          </CardContent>
        </Card>
      </div>

      {/* Equipment Table */}
      <Card className="mb-8">
        <CardHeader>
          <CardTitle>Equipment Inventory</CardTitle>
          <CardDescription>All installed devices and their warranty status</CardDescription>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Device</TableHead>
                <TableHead>Model / Serial</TableHead>
                <TableHead>Room</TableHead>
                <TableHead>Installed</TableHead>
                <TableHead>Warranty</TableHead>
                <TableHead>Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {assets.map((asset) => (
                <TableRow key={asset.id}>
                  <TableCell>
                    <div>
                      <p className="text-sm text-neutral-900">{asset.device}</p>
                      <Badge variant="outline" className="mt-1 text-xs">
                        {asset.category}
                      </Badge>
                    </div>
                  </TableCell>
                  <TableCell>
                    <div className="text-sm">
                      <p className="text-neutral-900">{asset.model}</p>
                      <p className="text-neutral-500 text-xs">{asset.serial}</p>
                    </div>
                  </TableCell>
                  <TableCell className="text-sm text-neutral-700">
                    {asset.room}
                  </TableCell>
                  <TableCell className="text-sm text-neutral-700">
                    {asset.installed}
                  </TableCell>
                  <TableCell>
                    <div>
                      <Badge variant="outline" className={
                        asset.warranty === 'Active' 
                          ? 'bg-green-50 text-green-700 border-green-200'
                          : 'bg-amber-50 text-amber-700 border-amber-200'
                      }>
                        {asset.warranty}
                      </Badge>
                      <p className="text-xs text-neutral-500 mt-1">
                        Until {asset.warrantyExpiry}
                      </p>
                    </div>
                  </TableCell>
                  <TableCell>
                    <Button size="sm" variant="outline">
                      Details
                    </Button>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>

      {/* Warranty Timeline */}
      <Card className="mb-8">
        <CardHeader>
          <CardTitle>Warranty Timeline</CardTitle>
          <CardDescription>Visual representation of warranty coverage</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {assets.map((asset) => {
              const percentage = Math.min((asset.daysRemaining / 730) * 100, 100);
              const isExpiring = asset.daysRemaining < 120;
              
              return (
                <div key={asset.id} className="space-y-2">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <span className="text-sm text-neutral-900 min-w-[200px]">
                        {asset.device}
                      </span>
                      {isExpiring && (
                        <Badge variant="outline" className="bg-amber-50 text-amber-700 border-amber-200 text-xs">
                          <AlertCircle className="w-3 h-3 mr-1" />
                          {asset.daysRemaining} days left
                        </Badge>
                      )}
                    </div>
                    <span className="text-sm text-neutral-600">
                      Expires {asset.warrantyExpiry}
                    </span>
                  </div>
                  <Progress 
                    value={percentage} 
                    className={`h-2 ${isExpiring ? '[&>div]:bg-amber-500' : ''}`}
                  />
                </div>
              );
            })}
          </div>
        </CardContent>
      </Card>

      {/* Upgrade Recommendations */}
      <Card className="border-blue-200 bg-blue-50">
        <CardHeader>
          <div className="flex items-center gap-2">
            <Sparkles className="w-5 h-5 text-blue-600" />
            <CardTitle className="text-base">AI Recommendations</CardTitle>
            <Badge variant="outline" className="bg-blue-100 border-blue-300 text-blue-700">
              AI
            </Badge>
          </div>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            <div className="p-4 bg-white border border-blue-200 rounded-lg">
              <div className="flex items-start justify-between mb-2">
                <div className="flex-1">
                  <p className="text-sm text-neutral-900 mb-1">Marantz AV Receiver Upgrade</p>
                  <p className="text-xs text-neutral-600">
                    The new AV7707 offers 8K support, better room correction, and comes with a 3-year warranty
                  </p>
                </div>
                <Badge variant="outline" className="bg-blue-50 text-blue-700 border-blue-200">
                  Recommended
                </Badge>
              </div>
              <div className="flex gap-2 mt-3">
                <Button size="sm">Learn More</Button>
                <Button size="sm" variant="outline">Get Quote</Button>
              </div>
            </div>

            <div className="p-4 bg-white border border-blue-200 rounded-lg">
              <div className="flex items-start justify-between mb-2">
                <div className="flex-1">
                  <p className="text-sm text-neutral-900 mb-1">Extended Warranty Plan</p>
                  <p className="text-xs text-neutral-600">
                    Extend coverage on all equipment for an additional 2 years with priority support
                  </p>
                </div>
              </div>
              <div className="flex gap-2 mt-3">
                <Button size="sm" variant="outline">View Plans</Button>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>
        </div>
      </div>
    </div>
  );
}