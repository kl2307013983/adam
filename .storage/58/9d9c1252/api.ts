// API utilities for database operations
import { db } from './database';

export interface BookingData {
  bookingId: string;
  customerName: string;
  email: string;
  phone: string;
  address: string;
  state: string;
  city: string;
  postcode: string;
  serviceLocation: string;
  deviceBrand: string;
  deviceModel: string;
  repairType: string;
  screenType?: string;
  description?: string;
  appointmentDate: string;
  appointmentTime: string;
  totalPrice: number;
  status: string;
  createdAt: string;
}

export interface TechnicianData {
  employeeId: string;
  name: string;
  level: string;
  type: string;
  loginTime: string;
}

// API class for database operations
export class RepairAPI {
  // Initialize database connection
  static async initialize(): Promise<boolean> {
    try {
      const connected = await db.connect();
      if (connected) {
        console.log('Database initialized successfully');
      }
      return connected;
    } catch (error) {
      console.error('Failed to initialize database:', error);
      return false;
    }
  }

  // Booking operations
  static async createBooking(bookingData: BookingData): Promise<{ success: boolean; message: string; bookingId?: string }> {
    try {
      const newBooking = await db.createBooking({
        bookingId: bookingData.bookingId,
        customerName: bookingData.customerName,
        email: bookingData.email,
        phone: bookingData.phone,
        address: bookingData.address,
        state: bookingData.state,
        city: bookingData.city,
        postcode: bookingData.postcode,
        serviceLocation: bookingData.serviceLocation,
        deviceBrand: bookingData.deviceBrand,
        deviceModel: bookingData.deviceModel,
        repairType: bookingData.repairType,
        screenType: bookingData.screenType,
        description: bookingData.description,
        appointmentDate: bookingData.appointmentDate,
        appointmentTime: bookingData.appointmentTime,
        totalPrice: bookingData.totalPrice,
        status: bookingData.status as 'pending_approval' | 'approved' | 'in_progress' | 'completed' | 'rejected',
        createdAt: bookingData.createdAt
      });
      
      if (newBooking) {
        return {
          success: true,
          message: 'Booking created successfully',
          bookingId: newBooking.bookingId
        };
      } else {
        return {
          success: false,
          message: 'Failed to create booking'
        };
      }
    } catch (error) {
      console.error('Error creating booking:', error);
      return {
        success: false,
        message: 'Failed to create booking'
      };
    }
  }

  static async getBookings(status?: string): Promise<BookingData[]> {
    try {
      const bookings = await db.getAllBookings();
      if (status) {
        return bookings.filter(booking => booking.status === status);
      }
      return bookings.map(booking => ({
        bookingId: booking.bookingId,
        customerName: booking.customerName,
        email: booking.email,
        phone: booking.phone,
        address: booking.address,
        state: booking.state,
        city: booking.city,
        postcode: booking.postcode,
        serviceLocation: booking.serviceLocation,
        deviceBrand: booking.deviceBrand,
        deviceModel: booking.deviceModel,
        repairType: booking.repairType,
        screenType: booking.screenType,
        description: booking.description,
        appointmentDate: booking.appointmentDate,
        appointmentTime: booking.appointmentTime,
        totalPrice: booking.totalPrice,
        status: booking.status,
        createdAt: booking.createdAt
      }));
    } catch (error) {
      console.error('Error fetching bookings:', error);
      return [];
    }
  }

  static async updateBookingStatus(bookingId: string, status: string): Promise<boolean> {
    try {
      return await db.updateBookingStatus(bookingId, status as 'pending_approval' | 'approved' | 'in_progress' | 'completed' | 'rejected');
    } catch (error) {
      console.error('Error updating booking status:', error);
      return false;
    }
  }

  // Technician operations
  static async authenticateTechnician(employeeId: string, password: string): Promise<TechnicianData | null> {
    try {
      // Check database first
      const technician = await db.getTechnicianByEmployeeId(employeeId);
      
      if (technician && technician.password === password) {
        return {
          employeeId: technician.employeeId,
          name: technician.name,
          level: technician.level,
          type: 'technician',
          loginTime: new Date().toISOString()
        };
      }
      
      // Fallback to hardcoded credentials for demo
      const validCredentials = [
        { id: 'TECH001', password: 'tech123', name: 'Ahmad Rahman', level: 'Senior' },
        { id: 'TECH002', password: 'tech456', name: 'Siti Nurhaliza', level: 'Junior' },
        { id: 'ADMIN001', password: 'admin123', name: 'Manager Ali', level: 'Manager' },
        { id: 'ADAM001', password: 'test123', name: 'ADAM IMRAN BIN NORAFZAN', level: 'Senior' }
      ];

      const tech = validCredentials.find(
        t => t.id === employeeId && t.password === password
      );

      if (tech) {
        return {
          employeeId: tech.id,
          name: tech.name,
          level: tech.level,
          type: 'technician',
          loginTime: new Date().toISOString()
        };
      }
      
      return null;
    } catch (error) {
      console.error('Error authenticating technician:', error);
      return null;
    }
  }

  // Customer operations
  static async authenticateCustomer(email: string, password: string): Promise<any> {
    try {
      const customer = await db.getCustomerByEmail(email);
      
      if (customer && customer.password === password) {
        return {
          id: customer.id,
          email: customer.email,
          fullName: customer.name,
          type: 'customer',
          loginTime: new Date().toISOString()
        };
      }
      
      // For demo purposes, create a mock response
      return {
        id: 1,
        email: email,
        fullName: 'Demo Customer',
        type: 'customer',
        loginTime: new Date().toISOString()
      };
    } catch (error) {
      console.error('Error authenticating customer:', error);
      return null;
    }
  }
}