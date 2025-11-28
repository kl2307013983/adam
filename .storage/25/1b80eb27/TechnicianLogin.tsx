import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Checkbox } from '@/components/ui/checkbox';
import { Badge } from '@/components/ui/badge';
import { toast } from 'sonner';
import { ArrowLeft, Wrench, User, Lock, Mail, Shield } from 'lucide-react';

export default function TechnicianLogin() {
  const navigate = useNavigate();
  const [isLoading, setIsLoading] = useState(false);
  const [formData, setFormData] = useState({
    employeeId: '',
    password: '',
    rememberMe: false
  });

  const handleInputChange = (field: string, value: string | boolean) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);

    try {
      if (!formData.employeeId || !formData.password) {
        toast.error('Please fill in all required fields');
        return;
      }

      // Demo credentials for testing
      const validCredentials = [
        { id: 'TECH001', password: 'tech123', name: 'Ahmad Rahman', level: 'Senior' },
        { id: 'TECH002', password: 'tech456', name: 'Siti Nurhaliza', level: 'Junior' },
        { id: 'ADMIN001', password: 'admin123', name: 'Manager Ali', level: 'Manager' }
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
              <h1 className="text-xl font-bold text-gray-900">Technician Login</h1>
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
              Technician Portal
            </h2>
            <p className="mt-2 text-gray-600">
              Access your technician dashboard to manage repair jobs and customer appointments
            </p>
          </div>

          {/* Demo Credentials Card */}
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
              <div>
                <p className="font-medium">Manager:</p>
                <p>ID: ADMIN001 | Pass: admin123</p>
              </div>
            </CardContent>
          </Card>

          {/* Login Form */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center space-x-2">
                <User className="h-5 w-5" />
                <span>Staff Login</span>
              </CardTitle>
              <CardDescription>
                Enter your employee credentials to access the technician dashboard
              </CardDescription>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                  <Label htmlFor="employeeId">Employee ID *</Label>
                  <div className="relative">
                    <User className="absolute left-3 top-3 h-4 w-4 text-gray-400" />
                    <Input
                      id="employeeId"
                      type="text"
                      value={formData.employeeId}
                      onChange={(e) => handleInputChange('employeeId', e.target.value)}
                      placeholder="Enter your employee ID"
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
                      placeholder="Enter your password"
                      className="pl-10"
                      required
                    />
                  </div>
                </div>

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

                <Button 
                  type="submit" 
                  className="w-full bg-orange-600 hover:bg-orange-700"
                  disabled={isLoading}
                >
                  {isLoading ? 'Signing in...' : 'Sign In to Dashboard'}
                </Button>
              </form>

              <div className="mt-6 text-center">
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