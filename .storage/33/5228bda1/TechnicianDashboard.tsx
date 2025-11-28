import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { toast } from 'sonner';
import { Wrench, Calendar, Clock, LogOut, CheckCircle, AlertCircle, Users, Smartphone } from 'lucide-react';

interface Booking {
  bookingId: string;
  customerName: string;
  email: string;
  phone: string;
  deviceBrand: string;
  deviceModel: string;
  repairType: string;
  screenType?: string;
  appointmentDate: string;
  appointmentTime: string;
  status: string;
  createdAt: string;
  description?: string;
}

interface TechnicianAuth {
  employeeId: string;
  name: string;
  level: string;
  type: string;
  loginTime: string;
}

export default function TechnicianDashboard() {
  const navigate = useNavigate();
  const [technicianData, setTechnicianData] = useState<TechnicianAuth | null>(null);
  const [bookings, setBookings] = useState<Booking[]>([]);
  const [filterStatus, setFilterStatus] = useState<string>('all');

  useEffect(() => {
    // Check if technician is logged in
    const authData = localStorage.getItem('technicianAuth');
    if (!authData) {
      toast.error('Please login to access the technician dashboard');
      navigate('/technician-login');
      return;
    }

    const auth = JSON.parse(authData);
    setTechnicianData(auth);

    // Load all bookings
    loadAllBookings();
  }, [navigate]);

  const loadAllBookings = () => {
    const allBookings: Booking[] = [];
    
    // Get all bookings from localStorage
    for (let i = 0; i < localStorage.length; i++) {
      const key = localStorage.key(i);
      if (key && key.startsWith('booking_')) {
        try {
          const booking = JSON.parse(localStorage.getItem(key) || '');
          allBookings.push(booking);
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
    localStorage.removeItem('technicianAuth');
    toast.success('Logged out successfully');
    navigate('/');
  };

  const updateBookingStatus = (bookingId: string, newStatus: string) => {
    const bookingKey = `booking_${bookingId}`;
    const bookingData = localStorage.getItem(bookingKey);
    
    if (bookingData && technicianData) {
      const booking = JSON.parse(bookingData);
      booking.status = newStatus;
      booking.updatedAt = new Date().toISOString();
      booking.updatedBy = technicianData.name;
      
      localStorage.setItem(bookingKey, JSON.stringify(booking));
      loadAllBookings();
      toast.success(`Booking status updated to ${newStatus.replace('_', ' ')}`);
    }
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

  const filteredBookings = filterStatus === 'all' 
    ? bookings 
    : bookings.filter(booking => booking.status === filterStatus);

  const stats = {
    total: bookings.length,
    pending: bookings.filter(b => b.status === 'pending_approval').length,
    inProgress: bookings.filter(b => b.status === 'in_progress').length,
    completed: bookings.filter(b => b.status === 'completed').length
  };

  if (!technicianData) {
    return <div>Loading...</div>;
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-orange-50 via-white to-red-50">
      {/* Header */}
      <header className="bg-white shadow-sm border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex justify-between items-center">
            <div className="flex items-center space-x-4">
              <div className="flex items-center space-x-2">
                <Wrench className="h-6 w-6 text-orange-600" />
                <h1 className="text-xl font-bold text-gray-900">RepairPro</h1>
              </div>
              <Badge variant="outline" className="border-orange-200">
                Technician Portal
              </Badge>
            </div>
            <div className="flex items-center space-x-4">
              <div className="text-right">
                <p className="text-sm font-medium text-gray-900">{technicianData.name}</p>
                <p className="text-xs text-gray-500">{technicianData.level} • {technicianData.employeeId}</p>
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
            Technician Dashboard
          </h2>
          <p className="text-gray-600">
            Manage repair bookings and update job statuses.
          </p>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          <Card>
            <CardContent className="p-6 text-center">
              <Calendar className="h-8 w-8 text-blue-600 mx-auto mb-3" />
              <h3 className="font-semibold text-lg mb-2">Total Jobs</h3>
              <p className="text-2xl font-bold text-blue-600">{stats.total}</p>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-6 text-center">
              <AlertCircle className="h-8 w-8 text-yellow-600 mx-auto mb-3" />
              <h3 className="font-semibold text-lg mb-2">Pending</h3>
              <p className="text-2xl font-bold text-yellow-600">{stats.pending}</p>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-6 text-center">
              <Clock className="h-8 w-8 text-orange-600 mx-auto mb-3" />
              <h3 className="font-semibold text-lg mb-2">In Progress</h3>
              <p className="text-2xl font-bold text-orange-600">{stats.inProgress}</p>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-6 text-center">
              <CheckCircle className="h-8 w-8 text-green-600 mx-auto mb-3" />
              <h3 className="font-semibold text-lg mb-2">Completed</h3>
              <p className="text-2xl font-bold text-green-600">{stats.completed}</p>
            </CardContent>
          </Card>
        </div>

        {/* Bookings Management */}
        <Card>
          <CardHeader>
            <div className="flex justify-between items-center">
              <div>
                <CardTitle>Repair Jobs</CardTitle>
                <CardDescription>
                  Manage customer repair bookings and update job statuses
                </CardDescription>
              </div>
              <Select value={filterStatus} onValueChange={setFilterStatus}>
                <SelectTrigger className="w-48">
                  <SelectValue placeholder="Filter by status" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Jobs</SelectItem>
                  <SelectItem value="pending_approval">Pending Approval</SelectItem>
                  <SelectItem value="confirmed">Confirmed</SelectItem>
                  <SelectItem value="in_progress">In Progress</SelectItem>
                  <SelectItem value="completed">Completed</SelectItem>
                  <SelectItem value="cancelled">Cancelled</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </CardHeader>
          <CardContent>
            {filteredBookings.length === 0 ? (
              <div className="text-center py-8">
                <Smartphone className="h-12 w-12 text-gray-400 mx-auto mb-4" />
                <h3 className="text-lg font-medium text-gray-900 mb-2">
                  {filterStatus === 'all' ? 'No jobs yet' : `No ${filterStatus.replace('_', ' ')} jobs`}
                </h3>
                <p className="text-gray-600">
                  {filterStatus === 'all' 
                    ? 'No repair bookings have been made yet.' 
                    : `No jobs with ${filterStatus.replace('_', ' ')} status found.`
                  }
                </p>
              </div>
            ) : (
              <div className="space-y-4">
                {filteredBookings.map((booking) => (
                  <div key={booking.bookingId} className="border rounded-lg p-4 hover:bg-gray-50">
                    <div className="flex justify-between items-start mb-4">
                      <div>
                        <h4 className="font-semibold text-lg">
                          {booking.deviceBrand} {booking.deviceModel}
                        </h4>
                        <p className="text-gray-600">Job #{booking.bookingId}</p>
                      </div>
                      <Badge className={getStatusColor(booking.status)}>
                        {getStatusText(booking.status)}
                      </Badge>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-4 gap-4 text-sm mb-4">
                      <div>
                        <p className="font-medium text-gray-700">Customer</p>
                        <p className="text-gray-600">{booking.customerName}</p>
                        <p className="text-gray-500 text-xs">{booking.phone}</p>
                      </div>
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
                          {new Date(booking.appointmentDate).toLocaleDateString()}
                        </p>
                        <p className="text-gray-500 text-xs">{booking.appointmentTime}</p>
                      </div>
                      <div>
                        <p className="font-medium text-gray-700">Booked</p>
                        <p className="text-gray-600">
                          {new Date(booking.createdAt).toLocaleDateString()}
                        </p>
                      </div>
                    </div>

                    {booking.description && (
                      <div className="mb-4">
                        <p className="font-medium text-gray-700 text-sm">Problem Description:</p>
                        <p className="text-gray-600 text-sm bg-gray-50 p-2 rounded mt-1">
                          {booking.description}
                        </p>
                      </div>
                    )}

                    <div className="flex justify-between items-center">
                      <div className="flex items-center space-x-2">
                        <Users className="h-4 w-4 text-gray-400" />
                        <span className="text-sm text-gray-500">{booking.email}</span>
                      </div>
                      <div className="flex space-x-2">
                        {booking.status === 'pending_approval' && (
                          <>
                            <Button 
                              size="sm" 
                              variant="outline"
                              onClick={() => updateBookingStatus(booking.bookingId, 'confirmed')}
                            >
                              Approve
                            </Button>
                            <Button 
                              size="sm" 
                              variant="destructive"
                              onClick={() => updateBookingStatus(booking.bookingId, 'cancelled')}
                            >
                              Reject
                            </Button>
                          </>
                        )}
                        {booking.status === 'confirmed' && (
                          <Button 
                            size="sm"
                            onClick={() => updateBookingStatus(booking.bookingId, 'in_progress')}
                          >
                            Start Job
                          </Button>
                        )}
                        {booking.status === 'in_progress' && (
                          <Button 
                            size="sm"
                            className="bg-green-600 hover:bg-green-700"
                            onClick={() => updateBookingStatus(booking.bookingId, 'completed')}
                          >
                            Mark Complete
                          </Button>
                        )}
                      </div>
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