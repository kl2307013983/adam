import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { toast } from 'sonner';
import { User, Smartphone, Calendar, Clock, LogOut, Plus, Eye } from 'lucide-react';

interface Booking {
  bookingId: string;
  customerName: string;
  deviceBrand: string;
  deviceModel: string;
  repairType: string;
  screenType?: string;
  appointmentDate: string;
  appointmentTime: string;
  status: string;
  createdAt: string;
}

interface CustomerAuth {
  email: string;
  type: string;
  loginTime: string;
}

export default function CustomerDashboard() {
  const navigate = useNavigate();
  const [customerData, setCustomerData] = useState<CustomerAuth | null>(null);
  const [bookings, setBookings] = useState<Booking[]>([]);

  useEffect(() => {
    // Check if customer is logged in
    const authData = localStorage.getItem('customerAuth');
    if (!authData) {
      toast.error('Please login to access your dashboard');
      navigate('/customer-login');
      return;
    }

    const auth = JSON.parse(authData);
    setCustomerData(auth);

    // Load customer bookings
    loadBookings(auth.email);
  }, [navigate]);

  const loadBookings = (email: string) => {
    const allBookings: Booking[] = [];
    
    // Get all bookings from localStorage
    for (let i = 0; i < localStorage.length; i++) {
      const key = localStorage.key(i);
      if (key && key.startsWith('booking_')) {
        try {
          const booking = JSON.parse(localStorage.getItem(key) || '');
          if (booking.email === email) {
            allBookings.push(booking);
          }
        } catch (error) {
          console.error('Error parsing booking:', error);
        }
      }
    }

    // Sort by creation date (newest first)
    allBookings.sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());
    setBookings(allBookings);
  };

  const handleLogout = () => {
    localStorage.removeItem('customerAuth');
    toast.success('Logged out successfully');
    navigate('/');
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'pending_approval':
        return 'bg-yellow-100 text-yellow-800';
      case 'confirmed':
        return 'bg-blue-100 text-blue-800';
      case 'in_progress':
        return 'bg-orange-100 text-orange-800';
      case 'completed':
        return 'bg-green-100 text-green-800';
      case 'cancelled':
        return 'bg-red-100 text-red-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  const getStatusText = (status: string) => {
    switch (status) {
      case 'pending_approval':
        return 'Pending Approval';
      case 'confirmed':
        return 'Confirmed';
      case 'in_progress':
        return 'In Progress';
      case 'completed':
        return 'Completed';
      case 'cancelled':
        return 'Cancelled';
      default:
        return status;
    }
  };

  if (!customerData) {
    return <div>Loading...</div>;
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-indigo-50">
      {/* Header */}
      <header className="bg-white shadow-sm border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex justify-between items-center">
            <div className="flex items-center space-x-4">
              <div className="flex items-center space-x-2">
                <Smartphone className="h-6 w-6 text-blue-600" />
                <h1 className="text-xl font-bold text-gray-900">RepairPro</h1>
              </div>
              <Badge variant="outline">Customer Portal</Badge>
            </div>
            <div className="flex items-center space-x-4">
              <div className="flex items-center space-x-2">
                <User className="h-4 w-4 text-gray-500" />
                <span className="text-sm text-gray-700">{customerData.email}</span>
              </div>
              <Button variant="outline" onClick={handleLogout}>
                <LogOut className="h-4 w-4 mr-2" />
                Logout
              </Button>
            </div>
          </div>
        </div>
      </header>

      <div className="max-w-7xl mx-auto py-8 px-4 sm:px-6 lg:px-8">
        {/* Welcome Section */}
        <div className="mb-8">
          <h2 className="text-3xl font-bold text-gray-900 mb-2">
            Welcome to Your Dashboard
          </h2>
          <p className="text-gray-600">
            Manage your repair bookings and track the status of your devices.
          </p>
        </div>

        {/* Quick Actions */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <Card className="hover:shadow-lg transition-shadow cursor-pointer" onClick={() => navigate('/booking')}>
            <CardContent className="p-6 text-center">
              <Plus className="h-8 w-8 text-blue-600 mx-auto mb-3" />
              <h3 className="font-semibold text-lg mb-2">New Booking</h3>
              <p className="text-gray-600 text-sm">Book a new repair service</p>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-6 text-center">
              <Calendar className="h-8 w-8 text-green-600 mx-auto mb-3" />
              <h3 className="font-semibold text-lg mb-2">Total Bookings</h3>
              <p className="text-2xl font-bold text-green-600">{bookings.length}</p>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-6 text-center">
              <Clock className="h-8 w-8 text-orange-600 mx-auto mb-3" />
              <h3 className="font-semibold text-lg mb-2">Pending</h3>
              <p className="text-2xl font-bold text-orange-600">
                {bookings.filter(b => b.status === 'pending_approval').length}
              </p>
            </CardContent>
          </Card>
        </div>

        {/* Bookings List */}
        <Card>
          <CardHeader>
            <CardTitle>Your Repair Bookings</CardTitle>
            <CardDescription>
              Track the status of your repair requests and appointments
            </CardDescription>
          </CardHeader>
          <CardContent>
            {bookings.length === 0 ? (
              <div className="text-center py-8">
                <Smartphone className="h-12 w-12 text-gray-400 mx-auto mb-4" />
                <h3 className="text-lg font-medium text-gray-900 mb-2">No bookings yet</h3>
                <p className="text-gray-600 mb-4">You haven't made any repair bookings yet.</p>
                <Button onClick={() => navigate('/booking')}>
                  <Plus className="h-4 w-4 mr-2" />
                  Book Your First Repair
                </Button>
              </div>
            ) : (
              <div className="space-y-4">
                {bookings.map((booking) => (
                  <div key={booking.bookingId} className="border rounded-lg p-4 hover:bg-gray-50">
                    <div className="flex justify-between items-start mb-3">
                      <div>
                        <h4 className="font-semibold text-lg">
                          {booking.deviceBrand} {booking.deviceModel}
                        </h4>
                        <p className="text-gray-600">Booking #{booking.bookingId}</p>
                      </div>
                      <Badge className={getStatusColor(booking.status)}>
                        {getStatusText(booking.status)}
                      </Badge>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-sm">
                      <div>
                        <p className="font-medium text-gray-700">Service</p>
                        <p className="text-gray-600">{booking.repairType.replace('_', ' ')}</p>
                        {booking.screenType && (
                          <p className="text-gray-500 text-xs">Screen: {booking.screenType}</p>
                        )}
                      </div>
                      <div>
                        <p className="font-medium text-gray-700">Appointment</p>
                        <p className="text-gray-600">
                          {new Date(booking.appointmentDate).toLocaleDateString()} at {booking.appointmentTime}
                        </p>
                      </div>
                      <div>
                        <p className="font-medium text-gray-700">Booked On</p>
                        <p className="text-gray-600">
                          {new Date(booking.createdAt).toLocaleDateString()}
                        </p>
                      </div>
                    </div>

                    <div className="mt-4 flex justify-end">
                      <Button variant="outline" size="sm">
                        <Eye className="h-4 w-4 mr-2" />
                        View Details
                      </Button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}