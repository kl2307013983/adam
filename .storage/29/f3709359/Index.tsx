import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { useNavigate } from 'react-router-dom';
import { Smartphone, Wrench, Clock, CheckCircle, Star, Phone, Mail, MapPin, User, UserCheck } from 'lucide-react';

export default function Index() {
  const navigate = useNavigate();

  const services = [
    {
      title: 'Screen Replacement',
      description: 'Cracked or damaged screen? We\'ll have it looking like new.',
      price: 'From RM 189',
      duration: '30-45 mins',
      icon: <Smartphone className="h-8 w-8" />,
      options: 'TFT or Original available'
    },
    {
      title: 'Battery Replacement',
      description: 'Poor battery life? Get a fresh battery installed.',
      price: 'From RM 149',
      duration: '20-30 mins',
      icon: <Wrench className="h-8 w-8" />
    },
    {
      title: 'Charging Port Repair',
      description: 'Phone not charging? We\'ll fix your charging port.',
      price: 'From RM 129',
      duration: '25-35 mins',
      icon: <Wrench className="h-8 w-8" />
    },
    {
      title: 'Camera Repair',
      description: 'Blurry photos or broken camera? We can help.',
      price: 'From RM 199',
      duration: '40-60 mins',
      icon: <Smartphone className="h-8 w-8" />
    },
    {
      title: 'Water Damage Repair',
      description: 'Dropped your phone in water? Quick action can save it.',
      price: 'From RM 259',
      duration: '2-4 hours',
      icon: <Wrench className="h-8 w-8" />
    },
    {
      title: 'Software Issues',
      description: 'Frozen screen, app crashes, or software problems.',
      price: 'From RM 99',
      duration: '15-30 mins',
      icon: <Smartphone className="h-8 w-8" />
    }
  ];

  const features = [
    { icon: <CheckCircle className="h-6 w-6" />, text: 'Same-day repairs available' },
    { icon: <Star className="h-6 w-6" />, text: '90-day warranty on all repairs' },
    { icon: <Clock className="h-6 w-6" />, text: 'Quick turnaround times' },
    { icon: <Wrench className="h-6 w-6" />, text: 'Certified technicians' }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-indigo-50">
      {/* Header */}
      <header className="bg-white shadow-sm border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex justify-between items-center">
            <div className="flex items-center space-x-2">
              <Smartphone className="h-8 w-8 text-blue-600" />
              <h1 className="text-2xl font-bold text-gray-900">RepairPro</h1>
            </div>
            <div className="flex items-center space-x-4">
              <div className="flex items-center space-x-2 text-sm text-gray-600">
                <Phone className="h-4 w-4" />
                <span>+60 12-345 6789</span>
              </div>
              <div className="flex space-x-2">
                <Button 
                  variant="outline" 
                  onClick={() => navigate('/customer-login')}
                  className="flex items-center space-x-2"
                >
                  <User className="h-4 w-4" />
                  <span>Customer Login</span>
                </Button>
                <Button 
                  variant="outline" 
                  onClick={() => navigate('/technician-login')}
                  className="flex items-center space-x-2"
                >
                  <UserCheck className="h-4 w-4" />
                  <span>Staff Login</span>
                </Button>
                <Button onClick={() => navigate('/booking')} className="bg-blue-600 hover:bg-blue-700">
                  Book Now
                </Button>
              </div>
            </div>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-5xl font-bold text-gray-900 mb-6">
            Professional Phone Repair
            <span className="block text-blue-600">In Minutes, Not Days</span>
          </h2>
          <p className="text-xl text-gray-600 mb-8 max-w-2xl mx-auto">
            Fast, reliable phone repair services with certified technicians. 
            Book your appointment online and get email approval confirmation.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button 
              size="lg" 
              onClick={() => navigate('/booking')}
              className="bg-blue-600 hover:bg-blue-700 text-lg px-8 py-3"
            >
              Book Repair Now
            </Button>
            <Button 
              size="lg" 
              variant="outline"
              onClick={() => navigate('/customer-login')}
              className="text-lg px-8 py-3"
            >
              Customer Portal
            </Button>
          </div>
          <div className="mt-6 flex items-center justify-center space-x-2 text-sm text-gray-600">
            <Mail className="h-4 w-4" />
            <span>Instant email approval • Malaysian Ringgit (RM) pricing</span>
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {features.map((feature, index) => (
              <div key={index} className="flex items-center space-x-3">
                <div className="text-blue-600">{feature.icon}</div>
                <span className="text-gray-700 font-medium">{feature.text}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Services */}
      <section className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h3 className="text-4xl font-bold text-gray-900 mb-4">Our Repair Services</h3>
            <p className="text-xl text-gray-600">Professional repairs for all major phone brands • Prices in Malaysian Ringgit (RM)</p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {services.map((service, index) => (
              <Card key={index} className="hover:shadow-lg transition-shadow duration-300">
                <CardHeader>
                  <div className="flex items-center space-x-3 mb-2">
                    <div className="text-blue-600">{service.icon}</div>
                    <CardTitle className="text-xl">{service.title}</CardTitle>
                  </div>
                  <CardDescription className="text-gray-600">
                    {service.description}
                  </CardDescription>
                  {service.options && (
                    <div className="mt-2">
                      <Badge variant="outline" className="text-xs">
                        {service.options}
                      </Badge>
                    </div>
                  )}
                </CardHeader>
                <CardContent>
                  <div className="flex justify-between items-center mb-4">
                    <Badge variant="secondary" className="text-lg font-semibold text-green-700">
                      {service.price}
                    </Badge>
                    <div className="flex items-center space-x-1 text-sm text-gray-500">
                      <Clock className="h-4 w-4" />
                      <span>{service.duration}</span>
                    </div>
                  </div>
                  <Button 
                    className="w-full" 
                    onClick={() => navigate('/booking')}
                  >
                    Book This Service
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Login Portals Section */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-4xl mx-auto text-center px-4 sm:px-6 lg:px-8">
          <h3 className="text-3xl font-bold text-gray-900 mb-8">
            Access Your Account
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <Card className="hover:shadow-lg transition-shadow cursor-pointer" onClick={() => navigate('/customer-login')}>
              <CardContent className="p-8 text-center">
                <User className="h-12 w-12 text-blue-600 mx-auto mb-4" />
                <h4 className="text-xl font-semibold mb-2">Customer Portal</h4>
                <p className="text-gray-600 mb-4">
                  Track your repair bookings, view status updates, and manage your appointments.
                </p>
                <Button className="w-full">
                  Customer Login
                </Button>
              </CardContent>
            </Card>

            <Card className="hover:shadow-lg transition-shadow cursor-pointer" onClick={() => navigate('/technician-login')}>
              <CardContent className="p-8 text-center">
                <UserCheck className="h-12 w-12 text-orange-600 mx-auto mb-4" />
                <h4 className="text-xl font-semibold mb-2">Staff Portal</h4>
                <p className="text-gray-600 mb-4">
                  Manage repair jobs, update booking statuses, and handle customer requests.
                </p>
                <Button variant="outline" className="w-full border-orange-200 text-orange-600 hover:bg-orange-50">
                  Staff Login
                </Button>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-blue-600">
        <div className="max-w-4xl mx-auto text-center px-4 sm:px-6 lg:px-8">
          <h3 className="text-4xl font-bold text-white mb-6">
            Ready to Fix Your Phone?
          </h3>
          <p className="text-xl text-blue-100 mb-8">
            Book your repair appointment now and get instant email approval with pricing in RM.
          </p>
          <Button 
            size="lg" 
            variant="secondary"
            onClick={() => navigate('/booking')}
            className="text-lg px-8 py-3"
          >
            Schedule Appointment
          </Button>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div>
              <div className="flex items-center space-x-2 mb-4">
                <Smartphone className="h-6 w-6" />
                <span className="text-xl font-bold">RepairPro</span>
              </div>
              <p className="text-gray-400">
                Professional phone repair services with certified technicians and quality parts. 
                Serving Malaysia with competitive RM pricing.
              </p>
            </div>
            <div>
              <h4 className="text-lg font-semibold mb-4">Contact Info</h4>
              <div className="space-y-2 text-gray-400">
                <div className="flex items-center space-x-2">
                  <Phone className="h-4 w-4" />
                  <span>+60 12-345 6789</span>
                </div>
                <div className="flex items-center space-x-2">
                  <Mail className="h-4 w-4" />
                  <span>info@repairpro.my</span>
                </div>
                <div className="flex items-center space-x-2">
                  <MapPin className="h-4 w-4" />
                  <span>123 Tech Plaza, Kuala Lumpur, Malaysia</span>
                </div>
              </div>
            </div>
            <div>
              <h4 className="text-lg font-semibold mb-4">Business Hours</h4>
              <div className="space-y-1 text-gray-400">
                <p>Monday - Friday: 9:00 AM - 7:00 PM</p>
                <p>Saturday: 10:00 AM - 6:00 PM</p>
                <p>Sunday: 12:00 PM - 5:00 PM</p>
              </div>
            </div>
          </div>
          <div className="border-t border-gray-800 mt-8 pt-8 text-center text-gray-400">
            <p>&copy; 2024 RepairPro Malaysia. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}