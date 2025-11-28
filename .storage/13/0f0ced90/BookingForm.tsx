import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { Checkbox } from '@/components/ui/checkbox';
import { Calendar } from '@/components/ui/calendar';
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover';
import { toast } from 'sonner';
import { CalendarIcon, ArrowLeft, Smartphone } from 'lucide-react';
import { format } from 'date-fns';
import { cn } from '@/lib/utils';

interface BookingData {
  customerName: string;
  email: string;
  phone: string;
  deviceBrand: string;
  deviceModel: string;
  repairType: string;
  urgency: string;
  description: string;
  appointmentDate: Date | undefined;
  appointmentTime: string;
  agreeTerms: boolean;
}

export default function BookingForm() {
  const navigate = useNavigate();
  const [step, setStep] = useState(1);
  const [bookingData, setBookingData] = useState<BookingData>({
    customerName: '',
    email: '',
    phone: '',
    deviceBrand: '',
    deviceModel: '',
    repairType: '',
    urgency: 'standard',
    description: '',
    appointmentDate: undefined,
    appointmentTime: '',
    agreeTerms: false
  });

  const repairServices = [
    { value: 'screen', label: 'Screen Replacement', price: '$89' },
    { value: 'battery', label: 'Battery Replacement', price: '$69' },
    { value: 'charging', label: 'Charging Port Repair', price: '$79' },
    { value: 'camera', label: 'Camera Repair', price: '$99' },
    { value: 'water', label: 'Water Damage Repair', price: '$129' },
    { value: 'software', label: 'Software Issues', price: '$49' },
    { value: 'other', label: 'Other (Describe below)', price: 'Quote' }
  ];

  const timeSlots = [
    '9:00 AM', '9:30 AM', '10:00 AM', '10:30 AM', '11:00 AM', '11:30 AM',
    '12:00 PM', '12:30 PM', '1:00 PM', '1:30 PM', '2:00 PM', '2:30 PM',
    '3:00 PM', '3:30 PM', '4:00 PM', '4:30 PM', '5:00 PM', '5:30 PM', '6:00 PM'
  ];

  const deviceBrands = ['iPhone', 'Samsung', 'Google Pixel', 'OnePlus', 'Huawei', 'Xiaomi', 'Other'];

  const handleInputChange = (field: keyof BookingData, value: string | Date | boolean | undefined) => {
    setBookingData(prev => ({ ...prev, [field]: value }));
  };

  const validateStep = (stepNumber: number): boolean => {
    switch (stepNumber) {
      case 1:
        return !!(bookingData.customerName && bookingData.email && bookingData.phone);
      case 2:
        return !!(bookingData.deviceBrand && bookingData.deviceModel && bookingData.repairType);
      case 3:
        return !!(bookingData.appointmentDate && bookingData.appointmentTime && bookingData.agreeTerms);
      default:
        return true;
    }
  };

  const handleNext = () => {
    if (validateStep(step)) {
      setStep(step + 1);
    } else {
      toast.error('Please fill in all required fields');
    }
  };

  const handleSubmit = () => {
    if (validateStep(3)) {
      // Store booking data in localStorage for demo
      const bookingId = Date.now().toString();
      localStorage.setItem(`booking_${bookingId}`, JSON.stringify({
        ...bookingData,
        bookingId,
        status: 'confirmed',
        createdAt: new Date().toISOString()
      }));
      
      toast.success('Booking confirmed! You will receive a confirmation email shortly.');
      navigate('/booking-confirmation', { state: { bookingData, bookingId } });
    }
  };

  const selectedService = repairServices.find(service => service.value === bookingData.repairType);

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

      <div className="max-w-2xl mx-auto py-12 px-4 sm:px-6 lg:px-8">
        {/* Progress Indicator */}
        <div className="mb-8">
          <div className="flex items-center justify-between mb-4">
            {[1, 2, 3].map((stepNumber) => (
              <div
                key={stepNumber}
                className={cn(
                  "flex items-center justify-center w-10 h-10 rounded-full font-semibold",
                  stepNumber <= step
                    ? "bg-blue-600 text-white"
                    : "bg-gray-200 text-gray-600"
                )}
              >
                {stepNumber}
              </div>
            ))}
          </div>
          <div className="flex justify-between text-sm text-gray-600">
            <span>Contact Info</span>
            <span>Device & Service</span>
            <span>Schedule & Confirm</span>
          </div>
        </div>

        <Card>
          <CardHeader>
            <CardTitle>
              {step === 1 && 'Contact Information'}
              {step === 2 && 'Device & Service Details'}
              {step === 3 && 'Schedule Appointment'}
            </CardTitle>
            <CardDescription>
              {step === 1 && 'Please provide your contact details'}
              {step === 2 && 'Tell us about your device and the issue'}
              {step === 3 && 'Choose your preferred appointment time'}
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            {/* Step 1: Contact Information */}
            {step === 1 && (
              <>
                <div className="grid grid-cols-1 gap-4">
                  <div>
                    <Label htmlFor="customerName">Full Name *</Label>
                    <Input
                      id="customerName"
                      value={bookingData.customerName}
                      onChange={(e) => handleInputChange('customerName', e.target.value)}
                      placeholder="Enter your full name"
                    />
                  </div>
                  <div>
                    <Label htmlFor="email">Email Address *</Label>
                    <Input
                      id="email"
                      type="email"
                      value={bookingData.email}
                      onChange={(e) => handleInputChange('email', e.target.value)}
                      placeholder="Enter your email address"
                    />
                  </div>
                  <div>
                    <Label htmlFor="phone">Phone Number *</Label>
                    <Input
                      id="phone"
                      type="tel"
                      value={bookingData.phone}
                      onChange={(e) => handleInputChange('phone', e.target.value)}
                      placeholder="Enter your phone number"
                    />
                  </div>
                </div>
              </>
            )}

            {/* Step 2: Device & Service Details */}
            {step === 2 && (
              <>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="deviceBrand">Device Brand *</Label>
                    <Select value={bookingData.deviceBrand} onValueChange={(value) => handleInputChange('deviceBrand', value)}>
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
                      value={bookingData.deviceModel}
                      onChange={(e) => handleInputChange('deviceModel', e.target.value)}
                      placeholder="e.g., iPhone 14 Pro, Galaxy S23"
                    />
                  </div>
                </div>

                <div>
                  <Label>Repair Service Needed *</Label>
                  <RadioGroup
                    value={bookingData.repairType}
                    onValueChange={(value) => handleInputChange('repairType', value)}
                    className="mt-2"
                  >
                    {repairServices.map((service) => (
                      <div key={service.value} className="flex items-center space-x-2 p-3 border rounded-lg">
                        <RadioGroupItem value={service.value} id={service.value} />
                        <Label htmlFor={service.value} className="flex-1 cursor-pointer">
                          <div className="flex justify-between items-center">
                            <span>{service.label}</span>
                            <span className="font-semibold text-blue-600">{service.price}</span>
                          </div>
                        </Label>
                      </div>
                    ))}
                  </RadioGroup>
                </div>

                <div>
                  <Label>Urgency Level</Label>
                  <RadioGroup
                    value={bookingData.urgency}
                    onValueChange={(value) => handleInputChange('urgency', value)}
                    className="mt-2"
                  >
                    <div className="flex items-center space-x-2">
                      <RadioGroupItem value="standard" id="standard" />
                      <Label htmlFor="standard">Standard (1-2 days) - No extra charge</Label>
                    </div>
                    <div className="flex items-center space-x-2">
                      <RadioGroupItem value="urgent" id="urgent" />
                      <Label htmlFor="urgent">Urgent (Same day) - +$25</Label>
                    </div>
                  </RadioGroup>
                </div>

                <div>
                  <Label htmlFor="description">Problem Description</Label>
                  <Textarea
                    id="description"
                    value={bookingData.description}
                    onChange={(e) => handleInputChange('description', e.target.value)}
                    placeholder="Please describe the issue in detail..."
                    rows={4}
                  />
                </div>
              </>
            )}

            {/* Step 3: Schedule & Confirm */}
            {step === 3 && (
              <>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <Label>Preferred Date *</Label>
                    <Popover>
                      <PopoverTrigger asChild>
                        <Button
                          variant="outline"
                          className={cn(
                            "w-full justify-start text-left font-normal mt-2",
                            !bookingData.appointmentDate && "text-muted-foreground"
                          )}
                        >
                          <CalendarIcon className="mr-2 h-4 w-4" />
                          {bookingData.appointmentDate ? (
                            format(bookingData.appointmentDate, "PPP")
                          ) : (
                            <span>Pick a date</span>
                          )}
                        </Button>
                      </PopoverTrigger>
                      <PopoverContent className="w-auto p-0">
                        <Calendar
                          mode="single"
                          selected={bookingData.appointmentDate}
                          onSelect={(date) => handleInputChange('appointmentDate', date)}
                          disabled={(date) => date < new Date() || date.getDay() === 0}
                          initialFocus
                        />
                      </PopoverContent>
                    </Popover>
                  </div>

                  <div>
                    <Label htmlFor="appointmentTime">Preferred Time *</Label>
                    <Select value={bookingData.appointmentTime} onValueChange={(value) => handleInputChange('appointmentTime', value)}>
                      <SelectTrigger className="mt-2">
                        <SelectValue placeholder="Select time" />
                      </SelectTrigger>
                      <SelectContent>
                        {timeSlots.map((time) => (
                          <SelectItem key={time} value={time}>{time}</SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                </div>

                {/* Booking Summary */}
                <div className="bg-gray-50 p-4 rounded-lg">
                  <h4 className="font-semibold mb-3">Booking Summary</h4>
                  <div className="space-y-2 text-sm">
                    <div className="flex justify-between">
                      <span>Customer:</span>
                      <span>{bookingData.customerName}</span>
                    </div>
                    <div className="flex justify-between">
                      <span>Device:</span>
                      <span>{bookingData.deviceBrand} {bookingData.deviceModel}</span>
                    </div>
                    <div className="flex justify-between">
                      <span>Service:</span>
                      <span>{selectedService?.label}</span>
                    </div>
                    <div className="flex justify-between">
                      <span>Price:</span>
                      <span className="font-semibold">{selectedService?.price}</span>
                    </div>
                    {bookingData.urgency === 'urgent' && (
                      <div className="flex justify-between text-orange-600">
                        <span>Urgent Service:</span>
                        <span>+$25</span>
                      </div>
                    )}
                    <div className="flex justify-between">
                      <span>Date & Time:</span>
                      <span>
                        {bookingData.appointmentDate && format(bookingData.appointmentDate, "MMM dd, yyyy")} at {bookingData.appointmentTime}
                      </span>
                    </div>
                  </div>
                </div>

                <div className="flex items-center space-x-2">
                  <Checkbox
                    id="agreeTerms"
                    checked={bookingData.agreeTerms}
                    onCheckedChange={(checked) => handleInputChange('agreeTerms', checked)}
                  />
                  <Label htmlFor="agreeTerms" className="text-sm">
                    I agree to the terms and conditions and privacy policy *
                  </Label>
                </div>
              </>
            )}

            {/* Navigation Buttons */}
            <div className="flex justify-between pt-6">
              <Button
                variant="outline"
                onClick={() => setStep(step - 1)}
                disabled={step === 1}
              >
                Previous
              </Button>
              
              {step < 3 ? (
                <Button onClick={handleNext}>
                  Next
                </Button>
              ) : (
                <Button onClick={handleSubmit} className="bg-blue-600 hover:bg-blue-700">
                  Confirm Booking
                </Button>
              )}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}