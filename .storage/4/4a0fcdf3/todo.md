# Phone Repair Booking App - MVP Todo

## Core Features to Implement:
1. **Home/Landing Page** - Welcome page with service overview
2. **Booking Form** - Main repair booking interface
3. **Service Selection** - Different repair types (screen, battery, etc.)
4. **Contact Information** - Customer details form
5. **Appointment Confirmation** - Booking summary and confirmation

## Files to Create/Modify:
1. `src/pages/Index.tsx` - Main landing page with booking CTA
2. `src/pages/BookingForm.tsx` - Repair booking form page
3. `src/components/ServiceCard.tsx` - Individual service display component
4. `src/components/BookingConfirmation.tsx` - Confirmation dialog/page
5. `src/App.tsx` - Update routing for new pages
6. `index.html` - Update title to "Phone Repair Booking"

## Implementation Plan:
- Simple form-based booking system
- Local state management (no backend required for MVP)
- Responsive design using Tailwind CSS
- Use shadcn/ui components for professional look
- Store booking data in localStorage for demo purposes

## Repair Services to Include:
- Screen Replacement
- Battery Replacement
- Charging Port Repair
- Camera Repair
- Water Damage Repair
- Software Issues