import { useState } from 'react';
import { Mail, Sparkles } from 'lucide-react';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';

interface LoginPageProps {
  onLogin: () => void;
}

export function LoginPage({ onLogin }: LoginPageProps) {
  const [email, setEmail] = useState('');
  const [sent, setSent] = useState(false);

  const handleSendLink = () => {
    if (email) {
      setSent(true);
      // Simulate magic link - auto login after 2 seconds
      setTimeout(() => {
        onLogin();
      }, 2000);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-neutral-50 flex items-center justify-center p-4">
      <div className="w-full max-w-md">
        <div className="text-center mb-8">
          <div className="inline-flex items-center gap-2 mb-4">
            <Sparkles className="w-8 h-8 text-blue-600" />
            <h1 className="text-blue-600">D-Tools</h1>
          </div>
          <h2 className="text-neutral-900 mb-2">Welcome Back</h2>
          <p className="text-neutral-600">Access your project portal</p>
        </div>

        <Card>
          <CardHeader>
            <CardTitle>Sign In</CardTitle>
            <CardDescription>
              {sent 
                ? "Check your email for a secure login link" 
                : "Enter your email to receive a magic link"}
            </CardDescription>
          </CardHeader>
          <CardContent>
            {!sent ? (
              <div className="space-y-4">
                <div>
                  <Input
                    type="email"
                    placeholder="your@email.com"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    onKeyDown={(e) => e.key === 'Enter' && handleSendLink()}
                  />
                </div>
                <Button 
                  onClick={handleSendLink} 
                  className="w-full"
                  disabled={!email}
                >
                  <Mail className="w-4 h-4 mr-2" />
                  Send Magic Link
                </Button>
                
                <div className="relative">
                  <div className="absolute inset-0 flex items-center">
                    <div className="w-full border-t border-neutral-200"></div>
                  </div>
                  <div className="relative flex justify-center text-xs">
                    <span className="bg-white px-2 text-neutral-500">Or continue with</span>
                  </div>
                </div>

                <div className="grid grid-cols-3 gap-3">
                  <Button variant="outline" className="w-full" onClick={onLogin}>
                    Google
                  </Button>
                  <Button variant="outline" className="w-full" onClick={onLogin}>
                    Microsoft
                  </Button>
                  <Button variant="outline" className="w-full" onClick={onLogin}>
                    Apple
                  </Button>
                </div>
              </div>
            ) : (
              <div className="text-center py-8">
                <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Mail className="w-8 h-8 text-blue-600" />
                </div>
                <p className="text-neutral-600">
                  We sent a secure link to<br />
                  <span className="text-neutral-900">{email}</span>
                </p>
                <p className="text-sm text-neutral-500 mt-4">
                  Signing you in automatically...
                </p>
              </div>
            )}
          </CardContent>
        </Card>

        <p className="text-center text-sm text-neutral-500 mt-6">
          Powered by D-Tools Customer Portal
        </p>
      </div>
    </div>
  );
}
