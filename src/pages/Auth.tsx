import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Shield, AlertCircle } from 'lucide-react';
import { Button } from '../components/Button';
import { Input } from '../components/Input';
import { Card } from '../components/Card';
import { Header } from '../components/Header';
import { Footer } from '../components/Footer';
import { isValidEmail, isValidPassword } from '../lib/utils';
import { FORM_VALIDATION } from '../lib/constants';
import { useApp } from '../context/AppContext';

export function Auth() {
  const navigate = useNavigate();
  const { setUser } = useApp();
  const [isLogin, setIsLogin] = useState(true);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      // Validation
      if (!isValidEmail(email)) {
        setError('Please enter a valid email address');
        return;
      }

      if (!isValidPassword(password, FORM_VALIDATION.MIN_PASSWORD_LENGTH)) {
        setError(`Password must be at least ${FORM_VALIDATION.MIN_PASSWORD_LENGTH} characters`);
        return;
      }

      if (!isLogin && password !== confirmPassword) {
        setError('Passwords do not match');
        return;
      }

      // Simulate authentication (replace with real auth)
      await new Promise(resolve => setTimeout(resolve, 1000));

      // Check for existing user in localStorage
      const existingUsers = JSON.parse(localStorage.getItem('sentinel_users') || '{}');
      const existingUser = existingUsers[email];

      if (isLogin && !existingUser) {
        setError('No account found with this email');
        return;
      }

      if (!isLogin && existingUser) {
        setError('Account already exists. Please login.');
        return;
      }

      // Create or retrieve user
      const user = existingUser || {
        id: `user-${Date.now()}`,
        email,
        name: email.split('@')[0],
        createdAt: new Date().toISOString(),
        totalCheckIns: 0,
        lastLogin: new Date().toISOString(),
      };

      // Update last login for returning users
      if (existingUser) {
        user.lastLogin = new Date().toISOString();
      }

      // Save user to users database
      existingUsers[email] = user;
      localStorage.setItem('sentinel_users', JSON.stringify(existingUsers));

      setUser(user);
      
      // Navigate based on whether user is new or returning
      if (existingUser) {
        navigate('/dashboard'); // Returning user goes straight to dashboard
      } else {
        navigate('/consent'); // New user goes through consent flow
      }
    } catch (err) {
      setError('Authentication failed. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const handleDemoUser = () => {
    const demoUser = {
      id: 'demo-user',
      email: 'demo@sentinel.app',
      createdAt: new Date().toISOString(),
      totalCheckIns: 0,
    };
    setUser(demoUser);
    navigate('/consent');
  };

  return (
    <div className="min-h-screen bg-[#F5F2EC] flex flex-col">
      <Header />
      
      <div className="flex-1 flex items-center justify-center py-12 px-4 sm:px-6 lg:px-8">
        <div className="max-w-md w-full">
          <div className="text-center mb-8">
            <div className="flex justify-center mb-4">
              <div className="bg-[#D9D2C6] p-3 rounded-xl shadow-sm">
                <Shield className="w-8 h-8 text-[#8C7864]" />
              </div>
            </div>
            <h1 className="text-3xl font-bold text-[#4E4034] mb-2">
              {isLogin ? 'Welcome Back' : 'Create Account'}
            </h1>
            <p className="text-[#8C7864] text-base">
              {isLogin
                ? 'Continue your journey with SENTINEL'
                : 'Start monitoring your emotional well-being'}
            </p>
          </div>

          <Card>
            {error && (
              <div className="mb-4 p-3 bg-red-50 border border-red-200 rounded-lg flex items-start gap-2">
                <AlertCircle className="w-5 h-5 text-red-600 flex-shrink-0 mt-0.5" />
                <p className="text-sm text-red-800">{error}</p>
              </div>
            )}
            <form onSubmit={handleSubmit} className="space-y-4">
              <Input
                label="Email"
                type="email"
                value={email}
                onChange={setEmail}
                placeholder="your@email.com"
                required
              />

              <Input
                label="Password"
                type="password"
                value={password}
                onChange={setPassword}
                placeholder="••••••••"
                required
              />

              {!isLogin && (
                <Input
                  label="Confirm Password"
                  type="password"
                  value={confirmPassword}
                  onChange={setConfirmPassword}
                  placeholder="••••••••"
                  required
                />
              )}

              <div className="pt-2">
                <Button 
                  type="submit" 
                  fullWidth 
                  loading={loading}
                  size="lg"
                >
                  {isLogin ? 'Log In' : 'Sign Up'}
                </Button>
              </div>
            </form>

            <div className="mt-5 text-center">
              <button
                onClick={() => setIsLogin(!isLogin)}
                className="text-sm font-medium text-[#8C7864] hover:text-[#4E4034] transition-colors underline-offset-2 hover:underline"
              >
                {isLogin
                  ? "Don't have an account? Sign up"
                  : 'Already have an account? Log in'}
              </button>
            </div>
          </Card>

          <div className="mt-6">
            <div className="relative">
              <div className="absolute inset-0 flex items-center">
                <div className="w-full border-t border-[#D9D2C6]"></div>
              </div>
              <div className="relative flex justify-center text-sm">
                <span className="px-3 bg-[#F5F2EC] text-[#8C7864] font-medium">
                  Or
                </span>
              </div>
            </div>

            <Button
              onClick={handleDemoUser}
              variant="outline"
              fullWidth
              size="lg"
              className="mt-4"
            >
              Continue as Demo User
            </Button>
          </div>

          <p className="mt-8 text-center text-sm text-[#8C7864]">
            Your data is encrypted and private. We never share your information.
          </p>
        </div>
      </div>
      
      <Footer />
    </div>
  );
}
