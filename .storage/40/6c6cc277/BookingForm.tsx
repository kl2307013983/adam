import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Textarea } from '@/components/ui/textarea';
import { Badge } from '@/components/ui/badge';
import { toast } from 'sonner';
import { ArrowLeft, ArrowRight, Calendar, Clock, Smartphone, User, Mail, Phone, MapPin } from 'lucide-react';

export default function BookingForm() {
  const navigate = useNavigate();
  const [currentStep, setCurrentStep] = useState(1);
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

  const malaysianStates = [
    'Johor', 'Kedah', 'Kelantan', 'Kuala Lumpur', 'Labuan', 'Malacca', 'Negeri Sembilan',
    'Pahang', 'Penang', 'Perak', 'Perlis', 'Putrajaya', 'Sabah', 'Sarawak', 'Selangor', 'Terengganu'
  ];

  const handleInputChange = (field: string, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const validateStep = (step: number) => {
    switch (step) {
      case 1:
        return formData.fullName && formData.email && formData.phone && formData.address && 
               formData.state && formData.city && formData.postcode;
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
    if (service.hasScreenType && formData.screenType === 'Original') {
      price += 50;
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
        ...formData,
        totalPrice,
        status: 'pending_approval',
        createdAt: new Date().toISOString()
      };

      // Store booking data
      localStorage.setItem(`booking_${bookingId}`, JSON.stringify(bookingData));

      // Simulate email sending
      console.log('Sending email approval to:', formData.email);
      
      toast.success('Booking submitted successfully! Check your email for approval.');
      
      // Navigate to confirmation page with booking data
      navigate('/booking-confirmation', { 
        state: { bookingData } 
      });
    } catch (error) {
      toast.error('Failed to submit booking. Please try again.');
    }
  };

  const selectedService = repairServices.find(s => s.value === formData.repairType);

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
              <Smartphone className="h-6 w-6 text-blue-600" />
              <h1 className="text-xl font-bold text-gray-900">Book Repair Service</h1>
            </div>
          </div>
        </div>
      </header>

      <div className="max-w-4xl mx-auto py-8 px-4 sm:px-6 lg:px-8">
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
                <span>Contact Information & Location</span>
              </CardTitle>
              <CardDescription>
                Please provide your contact details and location for the repair service
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              {/* Contact Information */}
              <div>
                <h4 className="text-lg font-medium text-gray-900 mb-4">Contact Details</h4>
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

              {/* Location Information */}
              <div>
                <h4 className="text-lg font-medium text-gray-900 mb-4 flex items-center space-x-2">
                  <MapPin className="h-5 w-5" />
                  <span>Location Details</span>
                </h4>
                
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-4">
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
                      placeholder="Enter your city"
                      required
                    />
                  </div>
                  <div>
                    <Label htmlFor="postcode">Postcode *</Label>
                    <Input
                      id="postcode"
                      value={formData.postcode}
                      onChange={(e) => handleInputChange('postcode', e.target.value)}
                      placeholder="e.g., 50450"
                      required
                    />
                  </div>
                </div>

                <div>
                  <Label htmlFor="address">Complete Address *</Label>
                  <Textarea
                    id="address"
                    value={formData.address}
                    onChange={(e) => handleInputChange('address', e.target.value)}
                    placeholder="Enter your complete address (street, building, unit number)"
                    rows={3}
                    required
                  />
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

              {/* Price Display */}
              {formData.repairType && (
                <div className="bg-blue-50 p-4 rounded-lg">
                  <div className="flex justify-between items-center">
                    <span className="font-medium text-gray-700">Estimated Price:</span>
                    <Badge className="text-lg font-semibold bg-green-600">
                      RM {calculatePrice()}
                    </Badge>
                  </div>
                  {selectedService?.hasScreenType && formData.screenType === 'Original' && (
                    <p className="text-sm text-gray-600 mt-2">
                      Includes RM 50 premium for Original screen
                    </p>
                  )}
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
                    <span className="font-medium">{formData.fullName}</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Location:</span>
                    <span className="font-medium">{formData.city}, {formData.state}</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Device:</span>
                    <span className="font-medium">{formData.deviceBrand} {formData.deviceModel}</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Service:</span>
                    <span className="font-medium">{selectedService?.label}</span>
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
                      {formData.appointmentDate && new Date(formData.appointmentDate).toLocaleDateString()} 
                      {formData.appointmentTime && ` at ${formData.appointmentTime}`}
                    </span>
                  </div>
                  <div className="border-t pt-2 flex justify-between font-semibold">
                    <span>Total Price:</span>
                    <span className="text-green-600">RM {calculatePrice()}</span>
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
                  Submit Booking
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