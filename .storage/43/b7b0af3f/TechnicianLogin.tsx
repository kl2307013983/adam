import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Checkbox } from '@/components/ui/checkbox';
import { Badge } from '@/components/ui/badge';
import { toast } from 'sonner';
import { ArrowLeft, Wrench, User, Lock, Shield, UserPlus } from 'lucide-react';

interface Technician {
  employeeId: string;
  name: string;
  level: string;
  password: string;
  registeredAt: string;
}

export default function TechnicianLogin() {
  const navigate = useNavigate();
  const [isLogin, setIsLogin] = useState(true);
  const [isLoading, setIsLoading] = useState(false);
  const [formData, setFormData] = useState({
    employeeId: '',
    password: '',
    fullName: '',
    rememberMe: false
  });

  const handleInputChange = (field: string, value: string | boolean) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);

    try {
      if (isLogin) {
        // Login logic
        if (!formData.employeeId || !formData.password) {
          toast.error('Please fill in all required fields');
          return;
        }

        // Demo credentials for testing + your custom credential
        const validCredentials = [
          { id: 'TECH001', password: 'tech123', name: 'Ahmad Rahman', level: 'Senior' },
          { id: 'TECH002', password: 'tech456', name: 'Siti Nurhaliza', level: 'Junior' },
          { id: 'ADMIN001', password: 'admin123', name: 'Manager Ali', level: 'Manager' },
          { id: 'ADAM001', password: 'test123', name: 'ADAM IMRAN BIN NORAFZAN', level: 'Senior' }
        ];

        // Simulate login API call
        await new Promise(resolve => setTimeout(resolve, 1000));

        const technician = validCredentials.find(
          tech => tech.id === formData.employeeId && tech.password === formData.password
        );

        if (technician) {
          // Store technician session
          localStorage.setItem('technicianAuth', JSON.stringify({
            employeeId: technician.id,
            name: technician.name,
            level: technician.level,
            type: 'technician',
            loginTime: new Date().toISOString()
          }));

          toast.success(`Welcome back, ${technician.name}!`);
          navigate('/technician-dashboard');
        } else {
          toast.error('Invalid employee ID or password');
        }
      } else {
        // Registration logic
        if (!formData.employeeId || !formData.password || !formData.fullName) {
          toast.error('Please fill in all required fields');
          return;
        }

        if (formData.password.length < 6) {
          toast.error('Password must be at least 6 characters');
          return;
        }

        // Check if employee ID already exists
        const existingTechnicians: Technician[] = JSON.parse(localStorage.getItem('technicians') || '[]');
        if (existingTechnicians.find((tech: Technician) => tech.employeeId === formData.employeeId)) {
          toast.error('Employee ID already exists');
          return;
        }

        // Simulate registration API call
        await new Promise(resolve => setTimeout(resolve, 1000));

        // Store new technician
        const newTechnician: Technician = {
          employeeId: formData.employeeId,
          name: formData.fullName,
          level: 'Junior',
          password: formData.password,
          registeredAt: new Date().toISOString()
        };

        existingTechnicians.push(newTechnician);
        localStorage.setItem('technicians', JSON.stringify(existingTechnicians));

        toast.success('Registration successful! Please login with your credentials.');
        setIsLogin(true);
        setFormData(prev => ({ ...prev, fullName: '', password: '' }));
      }
    } catch (error) {
      toast.error('An error occurred. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-orange-50 via-white to-red-50">
      {/* Header */}
      <header className="bg-white shadow-sm border-b">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex items-center space-x-4">
            <Button 
              variant="ghost" 
              onClick={() => navigate('/')}
              className="flex items-center space-x-2"
            >
              <ArrowLeft className="h-4 w-4" />
              <span>Back to Home</span>
            </Button>
            <div className="flex items-center space-x-2">
              <Wrench className="h-6 w-6 text-orange-600" />
              <h1 className="text-xl font-bold text-gray-900">
                Technician {isLogin ? 'Login' : 'Registration'}
              </h1>
            </div>
          </div>
        </div>
      </header>

      <div className="flex items-center justify-center py-12 px-4 sm:px-6 lg:px-8">
        <div className="max-w-md w-full space-y-8">
          {/* Logo and Title */}
          <div className="text-center">
            <div className="flex items-center justify-center space-x-2 mb-4">
              <Wrench className="h-8 w-8 text-orange-600" />
              <span className="text-2xl font-bold text-gray-900">RepairPro</span>
              <Badge variant="secondary" className="ml-2">Staff</Badge>
            </div>
            <h2 className="text-3xl font-bold text-gray-900">
              {isLogin ? 'Technician Portal' : 'Join Our Team'}
            </h2>
            <p className="mt-2 text-gray-600">
              {isLogin 
                ? 'Access your technician dashboard to manage repair jobs and customer appointments'
                : 'Register as a new technician to join our repair team'
              }
            </p>
          </div>

          {/* Demo Credentials Card - Only show during login */}
          {isLogin && (
            <Card className="border-orange-200 bg-orange-50">
              <CardHeader className="pb-3">
                <CardTitle className="text-sm flex items-center space-x-2">
                  <Shield className="h-4 w-4 text-orange-600" />
                  <span>Demo Credentials</span>
                </CardTitle>
              </CardHeader>
              <CardContent className="text-xs space-y-2">
                <div className="grid grid-cols-2 gap-2">
                  <div>
                    <p className="font-medium">Senior Tech:</p>
                    <p>ID: TECH001</p>
                    <p>Pass: tech123</p>
                  </div>
                  <div>
                    <p className="font-medium">Junior Tech:</p>
                    <p>ID: TECH002</p>
                    <p>Pass: tech456</p>
                  </div>
                </div>
                <div className="grid grid-cols-2 gap-2 mt-2">
                  <div>
                    <p className="font-medium">Manager:</p>
                    <p>ID: ADMIN001</p>
                    <p>Pass: admin123</p>
                  </div>
                  <div>
                    <p className="font-medium">Adam Imran:</p>
                    <p>ID: ADAM001</p>
                    <p>Pass: test123</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          )}

          {/* Login/Registration Form */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center space-x-2">
                {isLogin ? <User className="h-5 w-5" /> : <UserPlus className="h-5 w-5" />}
                <span>{isLogin ? 'Staff Login' : 'Staff Registration'}</span>
              </CardTitle>
              <CardDescription>
                {isLogin 
                  ? 'Enter your employee credentials to access the technician dashboard'
                  : 'Create your technician account to join our team'
                }
              </CardDescription>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleSubmit} className="space-y-4">
                {!isLogin && (
                  <div>
                    <Label htmlFor="fullName">Full Name *</Label>
                    <Input
                      id="fullName"
                      type="text"
                      value={formData.fullName}
                      onChange={(e) => handleInputChange('fullName', e.target.value)}
                      placeholder="Enter your full name"
                      required
                    />
                  </div>
                )}

                <div>
                  <Label htmlFor="employeeId">Employee ID *</Label>
                  <div className="relative">
                    <User className="absolute left-3 top-3 h-4 w-4 text-gray-400" />
                    <Input
                      id="employeeId"
                      type="text"
                      value={formData.employeeId}
                      onChange={(e) => handleInputChange('employeeId', e.target.value)}
                      placeholder={isLogin ? "Enter your employee ID" : "Create an employee ID"}
                      className="pl-10"
                      required
                    />
                  </div>
                </div>

                <div>
                  <Label htmlFor="password">Password *</Label>
                  <div className="relative">
                    <Lock className="absolute left-3 top-3 h-4 w-4 text-gray-400" />
                    <Input
                      id="password"
                      type="password"
                      value={formData.password}
                      onChange={(e) => handleInputChange('password', e.target.value)}
                      placeholder={isLogin ? "Enter your password" : "Create a password (min 6 chars)"}
                      className="pl-10"
                      required
                    />
                  </div>
                </div>

                {isLogin && (
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-2">
                      <Checkbox
                        id="rememberMe"
                        checked={formData.rememberMe}
                        onCheckedChange={(checked) => handleInputChange('rememberMe', checked)}
                      />
                      <Label htmlFor="rememberMe" className="text-sm">
                        Remember me
                      </Label>
                    </div>
                    <Button variant="link" className="text-sm p-0">
                      Forgot password?
                    </Button>
                  </div>
                )}

                <Button 
                  type="submit" 
                  className="w-full bg-orange-600 hover:bg-orange-700"
                  disabled={isLoading}
                >
                  {isLoading 
                    ? (isLogin ? 'Signing in...' : 'Creating account...') 
                    : (isLogin ? 'Sign In to Dashboard' : 'Create Technician Account')
                  }
                </Button>
              </form>

              <div className="mt-6 text-center">
                <p className="text-sm text-gray-600">
                  {isLogin ? "New technician?" : "Already have an account?"}
                  <Button
                    variant="link"
                    onClick={() => setIsLogin(!isLogin)}
                    className="ml-1 p-0 text-orange-600"
                  >
                    {isLogin ? 'Register here' : 'Sign in'}
                  </Button>
                </p>
              </div>

              <div className="mt-4 text-center">
                <p className="text-xs text-gray-500">
                  Are you a customer?{' '}
                  <Link to="/customer-login" className="text-blue-600 hover:underline">
                    Login here
                  </Link>
                </p>
              </div>

              <div className="mt-4 p-3 bg-gray-50 rounded-lg">
                <p className="text-xs text-gray-600 text-center">
                  <Shield className="h-3 w-3 inline mr-1" />
                  Secure staff portal - Authorized personnel only
                </p>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}