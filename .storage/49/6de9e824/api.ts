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
        // Create tables if they don't exist
        await db.query(createTablesSQL);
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
      const sql = `
        INSERT INTO bookings (
          booking_id, customer_name, email, phone, address, state, city, postcode,
          service_location, device_brand, device_model, repair_type, screen_type,
          description, appointment_date, appointment_time, total_price, status
        ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
      `;
      
      const params = [
        bookingData.bookingId,
        bookingData.customerName,
        bookingData.email,
        bookingData.phone,
        bookingData.address,
        bookingData.state,
        bookingData.city,
        bookingData.postcode,
        bookingData.serviceLocation,
        bookingData.deviceBrand,
        bookingData.deviceModel,
        bookingData.repairType,
        bookingData.screenType || null,
        bookingData.description || null,
        bookingData.appointmentDate,
        bookingData.appointmentTime,
        bookingData.totalPrice,
        bookingData.status
      ];

      await db.query(sql, params);
      
      return {
        success: true,
        message: 'Booking created successfully',
        bookingId: bookingData.bookingId
      };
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
      let sql = 'SELECT * FROM bookings';
      const params: any[] = [];
      
      if (status) {
        sql += ' WHERE status = ?';
        params.push(status);
      }
      
      sql += ' ORDER BY created_at DESC';
      
      const result = await db.query(sql, params);
      return result.data || [];
    } catch (error) {
      console.error('Error fetching bookings:', error);
      return [];
    }
  }

  static async updateBookingStatus(bookingId: string, status: string, technicianId?: number): Promise<boolean> {
    try {
      let sql = 'UPDATE bookings SET status = ?';
      const params = [status];
      
      if (technicianId) {
        sql += ', assigned_technician_id = ?';
        params.push(technicianId);
      }
      
      sql += ' WHERE booking_id = ?';
      params.push(bookingId);
      
      await db.query(sql, params);
      return true;
    } catch (error) {
      console.error('Error updating booking status:', error);
      return false;
    }
  }

  // Technician operations
  static async authenticateTechnician(employeeId: string, password: string): Promise<TechnicianData | null> {
    try {
      const sql = 'SELECT * FROM technicians WHERE employee_id = ?';
      const result = await db.query(sql, [employeeId]);
      
      // In a real application, you would verify the password hash
      // For demo purposes, we'll use the hardcoded credentials
      const validCredentials = [
        { id: 'TECH001', password: 'tech123', name: 'Ahmad Rahman', level: 'Senior' },
        { id: 'TECH002', password: 'tech456', name: 'Siti Nurhaliza', level: 'Junior' },
        { id: 'ADMIN001', password: 'admin123', name: 'Manager Ali', level: 'Manager' },
        { id: 'ADAM001', password: 'test123', name: 'ADAM IMRAN BIN NORAFZAN', level: 'Senior' }
      ];

      const technician = validCredentials.find(
        tech => tech.id === employeeId && tech.password === password
      );

      if (technician) {
        return {
          employeeId: technician.id,
          name: technician.name,
          level: technician.level,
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
      const sql = 'SELECT * FROM users WHERE email = ?';
      const result = await db.query(sql, [email]);
      
      // In a real application, you would verify the password hash
      // For demo purposes, we'll create a mock response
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

// Import the createTablesSQL from database.ts
import { createTablesSQL } from './database';