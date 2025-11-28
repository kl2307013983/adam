import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Textarea } from '@/components/ui/textarea';
import { Badge } from '@/components/ui/badge';
import { toast } from 'sonner';
import { ArrowLeft, ArrowRight, Calendar, Clock, Smartphone, User, Mail, MapPin, Database } from 'lucide-react';
import { db, initializeDatabase } from '@/lib/database';

export default function BookingForm() {
  const navigate = useNavigate();
  const [currentStep, setCurrentStep] = useState(1);
  const [isDbConnected, setIsDbConnected] = useState(false);
  const [formData, setFormData] = useState({
    // Contact Information
    fullName: '',
    email: '',
    phone: '',
    address: '',
    
    // Location Information
    state: '',
    city: '',
    postcode: '',
    serviceLocation: '',
    
    // Device Information
    deviceBrand: '',
    deviceModel: '',
    repairType: '',
    screenType: '',
    description: '',
    
    // Appointment Details
    appointmentDate: '',
    appointmentTime: ''
  });

  useEffect(() => {
    // Initialize database connection on component mount
    const initDb = async () => {
      const connected = await initializeDatabase();
      setIsDbConnected(connected);
    };
    initDb();
  }, []);

  const malaysianStates = [
    'Johor', 'Kedah', 'Kelantan', 'Kuala Lumpur', 'Labuan', 'Malacca', 'Negeri Sembilan',
    'Pahang', 'Penang', 'Perak', 'Perlis', 'Putrajaya', 'Sabah', 'Sarawak', 'Selangor', 'Terengganu'
  ];

  const serviceLocations = [
    { value: 'shop_visit', label: 'Visit Our Shop', description: 'Bring your device to our repair center', fee: 0 },
    { value: 'pickup_delivery', label: 'Pickup & Delivery', description: 'We collect and deliver your device', fee: 20 },
    { value: 'onsite_repair', label: 'On-site Repair', description: 'Technician visits your location', fee: 50 }
  ];

  const repairServices = [
    { value: 'screen_replacement', label: 'Screen Replacement', basePrice: 189, hasScreenType: true },
    { value: 'battery_replacement', label: 'Battery Replacement', basePrice: 149, hasScreenType: false },
    { value: 'charging_port', label: 'Charging Port Repair', basePrice: 129, hasScreenType: false },
    { value: 'camera_repair', label: 'Camera Repair', basePrice: 199, hasScreenType: false },
    { value: 'water_damage', label: 'Water Damage Repair', basePrice: 259, hasScreenType: false },
    { value: 'software_issues', label: 'Software Issues', basePrice: 99, hasScreenType: false }
  ];

  const timeSlots = [
    '09:00 AM', '09:30 AM', '10:00 AM', '10:30 AM', '11:00 AM', '11:30 AM',
    '12:00 PM', '12:30 PM', '01:00 PM', '01:30 PM', '02:00 PM', '02:30 PM',
    '03:00 PM', '03:30 PM', '04:00 PM', '04:30 PM', '05:00 PM', '05:30 PM'
  ];

  const deviceBrands = ['Apple', 'Samsung', 'Huawei', 'Xiaomi', 'Oppo', 'Vivo', 'OnePlus', 'Google', 'Other'];

  const handleInputChange = (field: string, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value || '' }));
  };

  const validateStep = (step: number) => {
    switch (step) {
      case 1:
        return formData.fullName && formData.email && formData.phone && formData.address && 
               formData.state && formData.city && formData.postcode && formData.serviceLocation;
      case 2:
        return formData.deviceBrand && formData.deviceModel && formData.repairType;
      case 3:
        return formData.appointmentDate && formData.appointmentTime;
      default:
        return false;
    }
  };

  const nextStep = () => {
    if (validateStep(currentStep)) {
      setCurrentStep(prev => prev + 1);
    } else {
      toast.error('Please fill in all required fields');
    }
  };

  const prevStep = () => {
    setCurrentStep(prev => prev - 1);
  };

  const calculatePrice = () => {
    const service = repairServices.find(s => s.value === formData.repairType);
    if (!service) return 0;
    
    let price = service.basePrice;
    
    // Screen type premium
    if (service.hasScreenType && formData.screenType === 'Original') {
      price += 50;
    }
    
    // Service location fees
    const location = serviceLocations.find(l => l.value === formData.serviceLocation);
    if (location) {
      price += location.fee;
    }
    
    return price;
  };

  const handleSubmit = async () => {
    if (!validateStep(3)) {
      toast.error('Please complete all required fields');
      return;
    }

    try {
      const bookingId = `BK${Date.now().toString().slice(-6)}`;
      const totalPrice = calculatePrice();
      
      const bookingData = {
        bookingId,
        customerName: formData.fullName,
        email: formData.email,
        phone: formData.phone,
        address: formData.address,
        state: formData.state,
        city: formData.city,
        postcode: formData.postcode,
        serviceLocation: formData.serviceLocation,
        deviceBrand: formData.deviceBrand,
        deviceModel: formData.deviceModel,
        repairType: formData.repairType,
        screenType: formData.screenType,
        description: formData.description,
        appointmentDate: formData.appointmentDate,
        appointmentTime: formData.appointmentTime,
        totalPrice,
        status: 'pending_approval' as const,
        createdAt: new Date().toISOString()
      };

      // Save to database
      const savedBooking = await db.createBooking(bookingData);
      
      if (savedBooking) {
        console.log('Booking saved:', savedBooking.bookingId);
        toast.success(`Booking submitted successfully! Total: RM ${totalPrice}`);
        
        // Navigate to confirmation page with booking data
        navigate('/booking-confirmation', { 
          state: { bookingData: savedBooking } 
        });
      } else {
        // Fallback to localStorage
        localStorage.setItem(`booking_${bookingId}`, JSON.stringify(bookingData));
        toast.success(`Booking saved locally! Total: RM ${totalPrice}`);
        
        navigate('/booking-confirmation', { 
          state: { bookingData } 
        });
      }
    } catch (error) {
      console.error('Booking submission error:', error);
      toast.error('Failed to submit booking. Please try again.');
    }
  };

  const selectedService = repairServices.find(s => s.value === formData.repairType);
  const selectedLocation = serviceLocations.find(s => s.value === formData.serviceLocation);
  const totalPrice = calculatePrice();

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-indigo-50">
      {/* Header */}
      <header className="bg-white shadow-sm border-b">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex items-center justify-between">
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
                <Smartphone className="h-6 w-6 text-blue-600" />
                <h1 className="text-xl font-bold text-gray-900">Book Repair Service</h1>
              </div>
            </div>
            
            {/* Database Status and Total Price */}
            <div className="flex items-center space-x-4">
              {totalPrice > 0 && (
                <div className="flex items-center space-x-2">
                  <span className="text-sm text-gray-600">Total:</span>
                  <Badge className="bg-green-600 text-white font-bold">
                    RM {totalPrice}
                  </Badge>
                </div>
              )}
              <div className="flex items-center space-x-2">
                <Database className={`h-4 w-4 ${isDbConnected ? 'text-green-600' : 'text-orange-600'}`} />
                <Badge variant={isDbConnected ? 'default' : 'secondary'} className="text-xs">
                  {isDbConnected ? 'DB Connected' : 'Offline Mode'}
                </Badge>
              </div>
            </div>
          </div>
        </div>
      </header>

      <div className="max-w-4xl mx-auto py-8 px-4 sm:px-6 lg:px-8">
        {/* Database Status Alert */}
        {!isDbConnected && (
          <div className="mb-6 p-4 bg-orange-50 border border-orange-200 rounded-lg">
            <div className="flex items-center space-x-2">
              <Database className="h-5 w-5 text-orange-600" />
              <div>
                <h4 className="font-medium text-orange-800">Database Offline</h4>
                <p className="text-sm text-orange-700">
                  Running in offline mode. Data will be stored locally. 
                  <span className="font-medium"> Server: localhost:8080</span>
                </p>
              </div>
            </div>
          </div>
        )}

        {/* Progress Indicator */}
        <div className="mb-8">
          <div className="flex items-center justify-center space-x-8">
            {[1, 2, 3].map((step) => (
              <div key={step} className="flex items-center">
                <div className={`w-10 h-10 rounded-full flex items-center justify-center text-sm font-medium ${
                  step <= currentStep 
                    ? 'bg-blue-600 text-white' 
                    : 'bg-gray-200 text-gray-600'
                }`}>
                  {step}
                </div>
                <span className={`ml-2 text-sm ${
                  step <= currentStep ? 'text-blue-600 font-medium' : 'text-gray-500'
                }`}>
                  {step === 1 ? 'Contact & Location' : step === 2 ? 'Device Details' : 'Appointment'}
                </span>
                {step < 3 && (
                  <ArrowRight className="h-4 w-4 text-gray-400 ml-4" />
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Step 1: Contact Information & Location */}
        {currentStep === 1 && (
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center space-x-2">
                <User className="h-5 w-5" />
                <span>Contact Information & Service Location</span>
              </CardTitle>
              <CardDescription>
                Please provide your contact details and preferred service location
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              {/* Contact Information */}
              <div>
                <h4 className="font-medium text-gray-900 mb-4">Contact Details</h4>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="fullName">Full Name *</Label>
                    <Input
                      id="fullName"
                      value={formData.fullName}
                      onChange={(e) => handleInputChange('fullName', e.target.value)}
                      placeholder="Enter your full name"
                      required
                    />
                  </div>
                  <div>
                    <Label htmlFor="phone">Phone Number *</Label>
                    <Input
                      id="phone"
                      value={formData.phone}
                      onChange={(e) => handleInputChange('phone', e.target.value)}
                      placeholder="e.g., +60 12-345 6789"
                      required
                    />
                  </div>
                </div>
                
                <div className="mt-4">
                  <Label htmlFor="email">Email Address *</Label>
                  <div className="relative">
                    <Mail className="absolute left-3 top-3 h-4 w-4 text-gray-400" />
                    <Input
                      id="email"
                      type="email"
                      value={formData.email}
                      onChange={(e) => handleInputChange('email', e.target.value)}
                      placeholder="Enter your email address"
                      className="pl-10"
                      required
                    />
                  </div>
                </div>
              </div>

              {/* Address Information */}
              <div>
                <h4 className="font-medium text-gray-900 mb-4">Address Information</h4>
                <div className="space-y-4">
                  <div>
                    <Label htmlFor="address">Street Address *</Label>
                    <div className="relative">
                      <MapPin className="absolute left-3 top-3 h-4 w-4 text-gray-400" />
                      <Textarea
                        id="address"
                        value={formData.address}
                        onChange={(e) => handleInputChange('address', e.target.value)}
                        placeholder="Enter your street address"
                        className="pl-10"
                        required
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    <div>
                      <Label htmlFor="state">State *</Label>
                      <Select value={formData.state} onValueChange={(value) => handleInputChange('state', value)}>
                        <SelectTrigger>
                          <SelectValue placeholder="Select state" />
                        </SelectTrigger>
                        <SelectContent>
                          {malaysianStates.map((state) => (
                            <SelectItem key={state} value={state}>{state}</SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </div>
                    <div>
                      <Label htmlFor="city">City *</Label>
                      <Input
                        id="city"
                        value={formData.city}
                        onChange={(e) => handleInputChange('city', e.target.value)}
                        placeholder="Enter city"
                        required
                      />
                    </div>
                    <div>
                      <Label htmlFor="postcode">Postcode *</Label>
                      <Input
                        id="postcode"
                        value={formData.postcode}
                        onChange={(e) => handleInputChange('postcode', e.target.value)}
                        placeholder="Enter postcode"
                        required
                      />
                    </div>
                  </div>
                </div>
              </div>

              {/* Service Location */}
              <div>
                <h4 className="font-medium text-gray-900 mb-4">Service Location *</h4>
                <div className="space-y-3">
                  {serviceLocations.map((location) => (
                    <div
                      key={location.value}
                      className={`border rounded-lg p-4 cursor-pointer transition-colors ${
                        formData.serviceLocation === location.value
                          ? 'border-blue-500 bg-blue-50'
                          : 'border-gray-200 hover:border-gray-300'
                      }`}
                      onClick={() => handleInputChange('serviceLocation', location.value)}
                    >
                      <div className="flex items-start space-x-3">
                        <div className={`w-4 h-4 rounded-full border-2 mt-1 ${
                          formData.serviceLocation === location.value
                            ? 'border-blue-500 bg-blue-500'
                            : 'border-gray-300'
                        }`}>
                          {formData.serviceLocation === location.value && (
                            <div className="w-2 h-2 bg-white rounded-full mx-auto mt-0.5" />
                          )}
                        </div>
                        <div className="flex-1">
                          <div className="flex items-center justify-between">
                            <h5 className="font-medium text-gray-900">{location.label}</h5>
                            {location.fee > 0 && (
                              <Badge variant="outline" className="text-xs">
                                +RM {location.fee}
                              </Badge>
                            )}
                          </div>
                          <p className="text-sm text-gray-600 mt-1">{location.description}</p>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="flex justify-end">
                <Button onClick={nextStep}>
                  Next Step
                  <ArrowRight className="h-4 w-4 ml-2" />
                </Button>
              </div>
            </CardContent>
          </Card>
        )}

        {/* Step 2: Device Information */}
        {currentStep === 2 && (
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center space-x-2">
                <Smartphone className="h-5 w-5" />
                <span>Device Information</span>
              </CardTitle>
              <CardDescription>
                Tell us about your device and the repair needed
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="deviceBrand">Device Brand *</Label>
                  <Select value={formData.deviceBrand} onValueChange={(value) => handleInputChange('deviceBrand', value)}>
                    <SelectTrigger>
                      <SelectValue placeholder="Select brand" />
                    </SelectTrigger>
                    <SelectContent>
                      {deviceBrands.map((brand) => (
                        <SelectItem key={brand} value={brand}>{brand}</SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
                <div>
                  <Label htmlFor="deviceModel">Device Model *</Label>
                  <Input
                    id="deviceModel"
                    value={formData.deviceModel}
                    onChange={(e) => handleInputChange('deviceModel', e.target.value)}
                    placeholder="e.g., iPhone 14 Pro, Galaxy S23"
                    required
                  />
                </div>
              </div>

              <div>
                <Label htmlFor="repairType">Repair Service *</Label>
                <Select value={formData.repairType} onValueChange={(value) => handleInputChange('repairType', value)}>
                  <SelectTrigger>
                    <SelectValue placeholder="Select repair service" />
                  </SelectTrigger>
                  <SelectContent>
                    {repairServices.map((service) => (
                      <SelectItem key={service.value} value={service.value}>
                        <div className="flex justify-between items-center w-full">
                          <span>{service.label}</span>
                          <Badge variant="outline" className="ml-2">
                            RM {service.basePrice}
                          </Badge>
                        </div>
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              {/* Screen Type Selection for Screen Replacement */}
              {selectedService?.hasScreenType && (
                <div>
                  <Label htmlFor="screenType">Screen Type *</Label>
                  <Select value={formData.screenType} onValueChange={(value) => handleInputChange('screenType', value)}>
                    <SelectTrigger>
                      <SelectValue placeholder="Select screen type" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="TFT">
                        <div className="flex justify-between items-center w-full">
                          <span>TFT Screen</span>
                          <Badge variant="outline" className="ml-2">
                            RM {selectedService.basePrice}
                          </Badge>
                        </div>
                      </SelectItem>
                      <SelectItem value="Original">
                        <div className="flex justify-between items-center w-full">
                          <span>Original Screen</span>
                          <Badge variant="outline" className="ml-2">
                            RM {selectedService.basePrice + 50}
                          </Badge>
                        </div>
                      </SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              )}

              <div>
                <Label htmlFor="description">Problem Description (Optional)</Label>
                <Textarea
                  id="description"
                  value={formData.description}
                  onChange={(e) => handleInputChange('description', e.target.value)}
                  placeholder="Describe the issue with your device..."
                  rows={3}
                />
              </div>

              {/* Enhanced Price Display */}
              {formData.repairType && (
                <div className="bg-gradient-to-r from-blue-50 to-green-50 p-6 rounded-lg border-2 border-blue-200">
                  <h4 className="font-bold text-lg text-gray-900 mb-4 flex items-center">
                    <span>💰 Price Breakdown</span>
                  </h4>
                  <div className="space-y-3">
                    <div className="flex justify-between items-center py-2">
                      <span className="text-gray-700 font-medium">Base Service ({selectedService?.label}):</span>
                      <span className="font-bold text-lg">RM {selectedService?.basePrice || 0}</span>
                    </div>
                    
                    {selectedService?.hasScreenType && formData.screenType === 'Original' && (
                      <div className="flex justify-between items-center py-2 border-t border-gray-200">
                        <span className="text-gray-700 font-medium">Original Screen Premium:</span>
                        <span className="font-bold text-lg text-blue-600">+RM 50</span>
                      </div>
                    )}
                    
                    {selectedLocation && selectedLocation.fee > 0 && (
                      <div className="flex justify-between items-center py-2 border-t border-gray-200">
                        <span className="text-gray-700 font-medium">{selectedLocation.label}:</span>
                        <span className="font-bold text-lg text-blue-600">+RM {selectedLocation.fee}</span>
                      </div>
                    )}
                    
                    <div className="border-t-2 border-green-300 pt-4 flex justify-between items-center">
                      <span className="text-xl font-bold text-gray-900">TOTAL PRICE:</span>
                      <div className="text-right">
                        <Badge className="text-2xl font-bold bg-green-600 hover:bg-green-700 px-4 py-2">
                          RM {totalPrice}
                        </Badge>
                        <p className="text-xs text-gray-500 mt-1">Final amount to pay</p>
                      </div>
                    </div>
                  </div>
                </div>
              )}

              <div className="flex justify-between">
                <Button variant="outline" onClick={prevStep}>
                  <ArrowLeft className="h-4 w-4 mr-2" />
                  Previous
                </Button>
                <Button onClick={nextStep}>
                  Next Step
                  <ArrowRight className="h-4 w-4 ml-2" />
                </Button>
              </div>
            </CardContent>
          </Card>
        )}

        {/* Step 3: Appointment Details */}
        {currentStep === 3 && (
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center space-x-2">
                <Calendar className="h-5 w-5" />
                <span>Schedule Appointment</span>
              </CardTitle>
              <CardDescription>
                Choose your preferred date and time for the repair
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="appointmentDate">Preferred Date *</Label>
                  <Input
                    id="appointmentDate"
                    type="date"
                    value={formData.appointmentDate}
                    onChange={(e) => handleInputChange('appointmentDate', e.target.value)}
                    min={new Date().toISOString().split('T')[0]}
                    required
                  />
                </div>
                <div>
                  <Label htmlFor="appointmentTime">Preferred Time *</Label>
                  <Select value={formData.appointmentTime} onValueChange={(value) => handleInputChange('appointmentTime', value)}>
                    <SelectTrigger>
                      <SelectValue placeholder="Select time slot" />
                    </SelectTrigger>
                    <SelectContent>
                      {timeSlots.map((time) => (
                        <SelectItem key={time} value={time}>
                          <div className="flex items-center space-x-2">
                            <Clock className="h-4 w-4" />
                            <span>{time}</span>
                          </div>
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
              </div>

              {/* Booking Summary */}
              <div className="bg-gray-50 p-4 rounded-lg">
                <h4 className="font-semibold text-gray-900 mb-3">Booking Summary</h4>
                <div className="space-y-2 text-sm">
                  <div className="flex justify-between">
                    <span>Customer:</span>
                    <span className="font-medium">{formData.fullName || 'Not specified'}</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Location:</span>
                    <span className="font-medium">{formData.city || 'Not specified'}, {formData.state || 'Not specified'}</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Service Type:</span>
                    <span className="font-medium">{selectedLocation?.label || 'Not selected'}</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Device:</span>
                    <span className="font-medium">{formData.deviceBrand || 'Not specified'} {formData.deviceModel || ''}</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Service:</span>
                    <span className="font-medium">{selectedService?.label || 'Not selected'}</span>
                  </div>
                  {selectedService?.hasScreenType && formData.screenType && (
                    <div className="flex justify-between">
                      <span>Screen Type:</span>
                      <span className="font-medium">{formData.screenType}</span>
                    </div>
                  )}
                  <div className="flex justify-between">
                    <span>Date & Time:</span>
                    <span className="font-medium">
                      {formData.appointmentDate ? new Date(formData.appointmentDate).toLocaleDateString() : 'Not selected'} 
                      {formData.appointmentTime ? ` at ${formData.appointmentTime}` : ''}
                    </span>
                  </div>
                  <div className="border-t-2 border-green-300 pt-3 mt-3 flex justify-between font-bold text-lg">
                    <span className="text-gray-900">TOTAL AMOUNT:</span>
                    <span className="text-green-600 text-xl">RM {totalPrice}</span>
                  </div>
                </div>
              </div>

              <div className="bg-blue-50 p-4 rounded-lg">
                <p className="text-sm text-blue-800">
                  <Mail className="h-4 w-4 inline mr-1" />
                  You will receive an email confirmation with approval status within 24 hours.
                </p>
              </div>

              <div className="flex justify-between">
                <Button variant="outline" onClick={prevStep}>
                  <ArrowLeft className="h-4 w-4 mr-2" />
                  Previous
                </Button>
                <Button onClick={handleSubmit} className="bg-green-600 hover:bg-green-700">
                  Submit Booking (RM {totalPrice})
                  <ArrowRight className="h-4 w-4 ml-2" />
                </Button>
              </div>
            </CardContent>
          </Card>
        )}
      </div>
    </div>
  );
}