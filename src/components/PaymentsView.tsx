import { useState } from 'react';
import { DollarSign, CreditCard, Download, Check, Calendar, ArrowRight, Sparkles } from 'lucide-react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from './ui/dialog';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { RadioGroup, RadioGroupItem } from './ui/radio-group';
import { Separator } from './ui/separator';

export function PaymentsView() {
  const [showPaymentDialog, setShowPaymentDialog] = useState(false);
  const [paymentMethod, setPaymentMethod] = useState('card');
  const [showSuccess, setShowSuccess] = useState(false);

  const payments = [
    {
      id: '1',
      milestone: 'Deposit (50%)',
      amount: 42500,
      status: 'paid',
      date: 'Nov 1, 2025',
      method: 'Credit Card ****4242'
    },
    {
      id: '2',
      milestone: 'Rough-in Complete (30%)',
      amount: 25500,
      status: 'paid',
      date: 'Nov 22, 2025',
      method: 'ACH Bank Transfer'
    },
    {
      id: '3',
      milestone: 'Project Completion (20%)',
      amount: 17000,
      status: 'pending',
      dueDate: 'Dec 15, 2025',
      method: null
    }
  ];

  const handlePayment = () => {
    setShowPaymentDialog(false);
    setShowSuccess(true);
    setTimeout(() => setShowSuccess(false), 3000);
  };

  return (
    <div className="p-6 lg:p-8 max-w-7xl mx-auto">
      <div className="flex gap-6">
        <div className="flex-1">
          {/* Header */}
          <div className="mb-8">
            <h1 className="text-neutral-900 mb-2">Payments</h1>
            <p className="text-neutral-600">Track your project payments and history</p>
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
                    Your project is 80% complete with $68,000 paid. Your final payment of $17,000 is due Dec 15 when installation finishes. You can pay now to close out early, or we'll send a reminder when the project is completed.
                  </p>
                  <Button variant="outline" size="sm" className="border-blue-300 text-blue-700 hover:bg-blue-100">
                    Setup auto-pay
                    <ArrowRight className="w-4 h-4 ml-2" />
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>

      {/* Payment Summary */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        <Card className="bg-gradient-to-br from-blue-50 to-blue-100 border-blue-200">
          <CardContent className="pt-6">
            <div className="flex items-center gap-3 mb-3">
              <div className="w-10 h-10 rounded-full bg-blue-600 flex items-center justify-center">
                <DollarSign className="w-5 h-5 text-white" />
              </div>
              <p className="text-sm text-blue-900">Total Project</p>
            </div>
            <p className="text-neutral-900 mb-1">$85,000</p>
            <p className="text-sm text-blue-700">Lakeview Residence</p>
          </CardContent>
        </Card>

        <Card className="bg-gradient-to-br from-green-50 to-green-100 border-green-200">
          <CardContent className="pt-6">
            <div className="flex items-center gap-3 mb-3">
              <div className="w-10 h-10 rounded-full bg-green-600 flex items-center justify-center">
                <Check className="w-5 h-5 text-white" />
              </div>
              <p className="text-sm text-green-900">Paid to Date</p>
            </div>
            <p className="text-neutral-900 mb-1">$68,000</p>
            <p className="text-sm text-green-700">80% complete</p>
          </CardContent>
        </Card>

        <Card className="bg-gradient-to-br from-amber-50 to-amber-100 border-amber-200">
          <CardContent className="pt-6">
            <div className="flex items-center gap-3 mb-3">
              <div className="w-10 h-10 rounded-full bg-amber-600 flex items-center justify-center">
                <Calendar className="w-5 h-5 text-white" />
              </div>
              <p className="text-sm text-amber-900">Remaining</p>
            </div>
            <p className="text-neutral-900 mb-1">$17,000</p>
            <p className="text-sm text-amber-700">Due Dec 15</p>
          </CardContent>
        </Card>
      </div>

      {/* Payment Schedule */}
      <Card className="mb-8">
        <CardHeader>
          <CardTitle>Payment Schedule</CardTitle>
          <CardDescription>Your milestone-based payment plan</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {payments.map((payment) => (
              <div key={payment.id} className="flex items-center gap-4 p-4 border border-neutral-200 rounded-lg">
                <div className={`w-12 h-12 rounded-full flex items-center justify-center ${
                  payment.status === 'paid' ? 'bg-green-100' : 'bg-amber-100'
                }`}>
                  {payment.status === 'paid' ? (
                    <Check className="w-6 h-6 text-green-600" />
                  ) : (
                    <DollarSign className="w-6 h-6 text-amber-600" />
                  )}
                </div>

                <div className="flex-1">
                  <p className="text-sm text-neutral-900 mb-1">{payment.milestone}</p>
                  <p className="text-xs text-neutral-600">
                    {payment.status === 'paid' 
                      ? `Paid ${payment.date} via ${payment.method}`
                      : `Due ${payment.dueDate}`
                    }
                  </p>
                </div>

                <div className="text-right">
                  <p className="text-neutral-900 mb-1">${payment.amount.toLocaleString()}</p>
                  <Badge variant="outline" className={
                    payment.status === 'paid'
                      ? 'bg-green-50 text-green-700 border-green-200'
                      : 'bg-amber-50 text-amber-700 border-amber-200'
                  }>
                    {payment.status === 'paid' ? 'Paid' : 'Pending'}
                  </Badge>
                </div>

                {payment.status === 'pending' && (
                  <Button onClick={() => setShowPaymentDialog(true)}>
                    Pay Now
                  </Button>
                )}

                {payment.status === 'paid' && (
                  <Button variant="outline" size="sm">
                    <Download className="w-4 h-4 mr-2" />
                    Receipt
                  </Button>
                )}
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Payment Methods */}
      <Card>
        <CardHeader>
          <CardTitle>Saved Payment Methods</CardTitle>
          <CardDescription>Manage your payment options</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            <div className="flex items-center gap-4 p-4 border border-neutral-200 rounded-lg">
              <CreditCard className="w-5 h-5 text-neutral-600" />
              <div className="flex-1">
                <p className="text-sm text-neutral-900">Visa ending in 4242</p>
                <p className="text-xs text-neutral-600">Expires 12/2026</p>
              </div>
              <Badge variant="outline" className="bg-blue-50 text-blue-700 border-blue-200">
                Default
              </Badge>
            </div>

            <div className="flex items-center gap-4 p-4 border border-neutral-200 rounded-lg">
              <CreditCard className="w-5 h-5 text-neutral-600" />
              <div className="flex-1">
                <p className="text-sm text-neutral-900">Bank Account ****3456</p>
                <p className="text-xs text-neutral-600">Chase Checking</p>
              </div>
            </div>

            <Button variant="outline" className="w-full">
              Add Payment Method
            </Button>
          </div>
        </CardContent>
      </Card>

      {/* Payment Dialog */}
      <Dialog open={showPaymentDialog} onOpenChange={setShowPaymentDialog}>
        <DialogContent className="max-w-md">
          <DialogHeader>
            <DialogTitle>Make Payment</DialogTitle>
            <DialogDescription>
              Complete your payment for project completion milestone
            </DialogDescription>
          </DialogHeader>

          <div className="space-y-6">
            {/* Amount */}
            <div className="p-4 bg-neutral-50 rounded-lg">
              <p className="text-sm text-neutral-600 mb-1">Amount Due</p>
              <p className="text-neutral-900">$17,000.00</p>
            </div>

            {/* Payment Method */}
            <div>
              <Label className="mb-3 block">Payment Method</Label>
              <RadioGroup value={paymentMethod} onValueChange={setPaymentMethod}>
                <div className="flex items-center space-x-2 p-3 border border-neutral-200 rounded-lg mb-2">
                  <RadioGroupItem value="card" id="card" />
                  <Label htmlFor="card" className="flex-1 cursor-pointer">
                    <div className="flex items-center gap-2">
                      <CreditCard className="w-4 h-4" />
                      <span>Credit Card ****4242</span>
                    </div>
                  </Label>
                </div>
                <div className="flex items-center space-x-2 p-3 border border-neutral-200 rounded-lg">
                  <RadioGroupItem value="ach" id="ach" />
                  <Label htmlFor="ach" className="flex-1 cursor-pointer">
                    <div className="flex items-center gap-2">
                      <CreditCard className="w-4 h-4" />
                      <span>Bank Account ****3456</span>
                    </div>
                  </Label>
                </div>
              </RadioGroup>
            </div>

            {/* CVV for card */}
            {paymentMethod === 'card' && (
              <div>
                <Label htmlFor="cvv">Security Code (CVV)</Label>
                <Input id="cvv" placeholder="123" maxLength={3} className="mt-2" />
              </div>
            )}

            <Separator />

            {/* Actions */}
            <div className="flex gap-2">
              <Button onClick={handlePayment} className="flex-1">
                Pay $17,000
              </Button>
              <Button variant="outline" onClick={() => setShowPaymentDialog(false)}>
                Cancel
              </Button>
            </div>

            <p className="text-xs text-center text-neutral-500">
              🔒 Secure payment processing. You'll receive a receipt via email.
            </p>
          </div>
        </DialogContent>
      </Dialog>

      {/* Success Dialog */}
      <Dialog open={showSuccess} onOpenChange={setShowSuccess}>
        <DialogContent className="max-w-md">
          <div className="text-center py-6">
            <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <Check className="w-8 h-8 text-green-600" />
            </div>
            <h2 className="text-neutral-900 mb-2">Payment Successful! 🎉</h2>
            <p className="text-neutral-600 mb-6">
              Your payment of $17,000 has been processed. A receipt has been sent to your email.
            </p>
            <Button onClick={() => setShowSuccess(false)} className="w-full">
              Done
            </Button>
          </div>
        </DialogContent>
      </Dialog>
        </div>
      </div>
    </div>
  );
}
