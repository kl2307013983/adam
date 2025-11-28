import { useLocation, useNavigate } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { CheckCircle, Calendar, Clock, Smartphone, Mail, Phone, MapPin, ArrowLeft } from 'lucide-react';
import { format } from 'date-fns';

export default function BookingConfirmation() {
  const location = useLocation();
  const navigate = useNavigate();
  const { bookingData, bookingId } = location.state || {};

  if (!bookingData) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-indigo-50 flex items-center justify-center">
        <Card className="max-w-md">
          <CardContent className="text-center p-6">
            <p className="text-gray-600 mb-4">No booking information found.</p>
            <Button onClick={() => navigate('/')}>Return to Home</Button>
          </CardContent>
        </Card>
      </div>
    );
  }

  const repairServices = {
    'screen': 'Screen Replacement',
    'battery': 'Battery Replacement',
    'charging': 'Charging Port Repair',
    'camera': 'Camera Repair',
    'water': 'Water Damage Repair',
    'software': 'Software Issues',
    'other': 'Other Repair'
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-indigo-50">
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
              <CheckCircle className="h-6 w-6 text-green-600" />
              <h1 className="text-xl font-bold text-gray-900">Booking Confirmed</h1>
            </div>
          </div>
        </div>
      </header>

      <div className="max-w-2xl mx-auto py-12 px-4 sm:px-6 lg:px-8">
        {/* Success Message */}
        <div className="text-center mb-8">
          <div className="inline-flex items-center justify-center w-16 h-16 bg-green-100 rounded-full mb-4">
            <CheckCircle className="h-8 w-8 text-green-600" />
          </div>
          <h2 className="text-3xl font-bold text-gray-900 mb-2">Booking Confirmed!</h2>
          <p className="text-lg text-gray-600">
            Your repair appointment has been successfully scheduled.
          </p>
          <Badge variant="secondary" className="mt-2">
            Booking ID: #{bookingId}
          </Badge>
        </div>

        {/* Booking Details */}
        <Card className="mb-6">
          <CardHeader>
            <CardTitle className="flex items-center space-x-2">
              <Smartphone className="h-5 w-5" />
              <span>Appointment Details</span>
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="flex items-center space-x-3">
                <Calendar className="h-5 w-5 text-blue-600" />
                <div>
                  <p className="font-medium">Date</p>
                  <p className="text-gray-600">
                    {bookingData.appointmentDate && format(new Date(bookingData.appointmentDate), "EEEE, MMMM dd, yyyy")}
                  </p>
                </div>
              </div>
              <div className="flex items-center space-x-3">
                <Clock className="h-5 w-5 text-blue-600" />
                <div>
                  <p className="font-medium">Time</p>
                  <p className="text-gray-600">{bookingData.appointmentTime}</p>
                </div>
              </div>
            </div>

            <div className="border-t pt-4">
              <h4 className="font-semibold mb-3">Service Information</h4>
              <div className="space-y-2">
                <div className="flex justify-between">
                  <span>Device:</span>
                  <span className="font-medium">{bookingData.deviceBrand} {bookingData.deviceModel}</span>
                </div>
                <div className="flex justify-between">
                  <span>Service:</span>
                  <span className="font-medium">{repairServices[bookingData.repairType as keyof typeof repairServices]}</span>
                </div>
                <div className="flex justify-between">
                  <span>Priority:</span>
                  <Badge variant={bookingData.urgency === 'urgent' ? 'destructive' : 'secondary'}>
                    {bookingData.urgency === 'urgent' ? 'Urgent (Same Day)' : 'Standard (1-2 Days)'}
                  </Badge>
                </div>
                {bookingData.description && (
                  <div>
                    <span className="block mb-1">Description:</span>
                    <p className="text-gray-600 text-sm bg-gray-50 p-2 rounded">
                      {bookingData.description}
                    </p>
                  </div>
                )}
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Contact Information */}
        <Card className="mb-6">
          <CardHeader>
            <CardTitle>Your Contact Information</CardTitle>
            <CardDescription>We'll use this information to contact you about your appointment</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              <div className="flex items-center space-x-3">
                <div className="w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center">
                  <span className="text-blue-600 font-semibold text-sm">
                    {bookingData.customerName.charAt(0).toUpperCase()}
                  </span>
                </div>
                <span className="font-medium">{bookingData.customerName}</span>
              </div>
              <div className="flex items-center space-x-3">
                <Mail className="h-4 w-4 text-gray-500" />
                <span className="text-gray-600">{bookingData.email}</span>
              </div>
              <div className="flex items-center space-x-3">
                <Phone className="h-4 w-4 text-gray-500" />
                <span className="text-gray-600">{bookingData.phone}</span>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Next Steps */}
        <Card className="mb-6">
          <CardHeader>
            <CardTitle>What Happens Next?</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              <div className="flex items-start space-x-3">
                <div className="w-6 h-6 bg-blue-600 text-white rounded-full flex items-center justify-center text-sm font-semibold mt-0.5">
                  1
                </div>
                <div>
                  <p className="font-medium">Confirmation Email</p>
                  <p className="text-sm text-gray-600">You'll receive a confirmation email with all the details within the next few minutes.</p>
                </div>
              </div>
              <div className="flex items-start space-x-3">
                <div className="w-6 h-6 bg-blue-600 text-white rounded-full flex items-center justify-center text-sm font-semibold mt-0.5">
                  2
                </div>
                <div>
                  <p className="font-medium">Reminder Call</p>
                  <p className="text-sm text-gray-600">We'll call you 1 hour before your appointment to confirm and provide any last-minute updates.</p>
                </div>
              </div>
              <div className="flex items-start space-x-3">
                <div className="w-6 h-6 bg-blue-600 text-white rounded-full flex items-center justify-center text-sm font-semibold mt-0.5">
                  3
                </div>
                <div>
                  <p className="font-medium">Visit Our Store</p>
                  <p className="text-sm text-gray-600">Bring your device and a valid ID to our store at your scheduled time.</p>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Store Location */}
        <Card className="mb-8">
          <CardHeader>
            <CardTitle className="flex items-center space-x-2">
              <MapPin className="h-5 w-5" />
              <span>Store Location</span>
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-2">
              <p className="font-medium">RepairPro - Main Location</p>
              <p className="text-gray-600">123 Tech Street</p>
              <p className="text-gray-600">City, ST 12345</p>
              <p className="text-gray-600">Phone: (555) 123-4567</p>
              <div className="mt-4">
                <Button variant="outline" size="sm">
                  Get Directions
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Action Buttons */}
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Button 
            onClick={() => navigate('/')}
            variant="outline"
            className="flex-1 sm:flex-none"
          >
            Return to Home
          </Button>
          <Button 
            onClick={() => navigate('/booking')}
            className="flex-1 sm:flex-none"
          >
            Book Another Repair
          </Button>
        </div>
      </div>
    </div>
  );
}