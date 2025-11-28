// Database configuration and connection utilities
export interface DatabaseConfig {
  host: string;
  port: number;
  database: string;
  username: string;
  password: string;
}

export interface BookingRecord {
  id?: number;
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
  status: 'pending_approval' | 'approved' | 'in_progress' | 'completed' | 'rejected';
  createdAt: string;
  updatedAt?: string;
}

export interface TechnicianRecord {
  id?: number;
  employeeId: string;
  name: string;
  email?: string;
  phone?: string;
  level: 'Junior' | 'Senior' | 'Manager';
  password: string;
  isActive: boolean;
  createdAt: string;
  updatedAt?: string;
}

export interface CustomerRecord {
  id?: number;
  customerId: string;
  name: string;
  email: string;
  phone: string;
  address?: string;
  city?: string;
  state?: string;
  postcode?: string;
  password: string;
  isActive: boolean;
  createdAt: string;
  updatedAt?: string;
}

// Database service class
export class DatabaseService {
  private config: DatabaseConfig;
  private isConnected: boolean = false;

  constructor(config: DatabaseConfig) {
    this.config = config;
  }

  // Initialize database connection
  async connect(): Promise<boolean> {
    try {
      // In a real application, you would use a database library like:
      // - mysql2 for MySQL
      // - pg for PostgreSQL
      // - sqlite3 for SQLite
      // - mongodb for MongoDB
      
      console.log('Connecting to database:', {
        host: this.config.host,
        port: this.config.port,
        database: this.config.database,
        username: this.config.username
      });

      // Simulate database connection
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      this.isConnected = true;
      console.log('✅ Database connected successfully');
      return true;
    } catch (error) {
      console.error('❌ Database connection failed:', error);
      this.isConnected = false;
      return false;
    }
  }

  // Check if database is connected
  isDbConnected(): boolean {
    return this.isConnected;
  }

  // Booking operations
  async createBooking(booking: Omit<BookingRecord, 'id'>): Promise<BookingRecord | null> {
    try {
      if (!this.isConnected) {
        console.log('Database not connected, using localStorage fallback');
      }

      // In a real application, you would execute SQL like:
      // INSERT INTO bookings (booking_id, customer_name, email, ...) VALUES (?, ?, ?, ...)
      
      const newBooking: BookingRecord = {
        id: Date.now(), // In real DB, this would be auto-generated
        ...booking,
        updatedAt: new Date().toISOString()
      };

      // Store in localStorage as fallback (replace with actual DB query)
      localStorage.setItem(`booking_${booking.bookingId}`, JSON.stringify(newBooking));
      
      console.log('✅ Booking created:', newBooking.bookingId);
      return newBooking;
    } catch (error) {
      console.error('❌ Failed to create booking:', error);
      return null;
    }
  }

  async getBookingById(bookingId: string): Promise<BookingRecord | null> {
    try {
      if (!this.isConnected) {
        console.log('Database not connected, using localStorage fallback');
      }

      // In real DB: SELECT * FROM bookings WHERE booking_id = ?
      const stored = localStorage.getItem(`booking_${bookingId}`);
      return stored ? JSON.parse(stored) : null;
    } catch (error) {
      console.error('❌ Failed to get booking:', error);
      return null;
    }
  }

  async getAllBookings(): Promise<BookingRecord[]> {
    try {
      if (!this.isConnected) {
        console.log('Database not connected, using localStorage fallback');
      }

      // In real DB: SELECT * FROM bookings ORDER BY created_at DESC
      const bookings: BookingRecord[] = [];
      
      for (let i = 0; i < localStorage.length; i++) {
        const key = localStorage.key(i);
        if (key?.startsWith('booking_')) {
          const booking = localStorage.getItem(key);
          if (booking) {
            bookings.push(JSON.parse(booking));
          }
        }
      }
      
      return bookings.sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());
    } catch (error) {
      console.error('❌ Failed to get bookings:', error);
      return [];
    }
  }

  async updateBookingStatus(bookingId: string, status: BookingRecord['status']): Promise<boolean> {
    try {
      if (!this.isConnected) {
        console.log('Database not connected, using localStorage fallback');
      }

      // In real DB: UPDATE bookings SET status = ?, updated_at = ? WHERE booking_id = ?
      const booking = await this.getBookingById(bookingId);
      if (booking) {
        booking.status = status;
        booking.updatedAt = new Date().toISOString();
        localStorage.setItem(`booking_${bookingId}`, JSON.stringify(booking));
        console.log('✅ Booking status updated:', bookingId, status);
        return true;
      }
      return false;
    } catch (error) {
      console.error('❌ Failed to update booking status:', error);
      return false;
    }
  }

  // Technician operations
  async createTechnician(technician: Omit<TechnicianRecord, 'id'>): Promise<TechnicianRecord | null> {
    try {
      if (!this.isConnected) {
        console.log('Database not connected, using localStorage fallback');
      }

      // In real DB: INSERT INTO technicians (employee_id, name, level, ...) VALUES (?, ?, ?, ...)
      const newTechnician: TechnicianRecord = {
        id: Date.now(),
        ...technician,
        updatedAt: new Date().toISOString()
      };

      // Store in localStorage as fallback
      const technicians = this.getTechniciansFromStorage();
      technicians.push(newTechnician);
      localStorage.setItem('technicians', JSON.stringify(technicians));
      
      console.log('✅ Technician created:', newTechnician.employeeId);
      return newTechnician;
    } catch (error) {
      console.error('❌ Failed to create technician:', error);
      return null;
    }
  }

  async getTechnicianByEmployeeId(employeeId: string): Promise<TechnicianRecord | null> {
    try {
      if (!this.isConnected) {
        console.log('Database not connected, using localStorage fallback');
      }

      // In real DB: SELECT * FROM technicians WHERE employee_id = ?
      const technicians = this.getTechniciansFromStorage();
      return technicians.find(t => t.employeeId === employeeId) || null;
    } catch (error) {
      console.error('❌ Failed to get technician:', error);
      return null;
    }
  }

  private getTechniciansFromStorage(): TechnicianRecord[] {
    try {
      const stored = localStorage.getItem('technicians');
      return stored ? JSON.parse(stored) : [];
    } catch {
      return [];
    }
  }

  // Customer operations
  async createCustomer(customer: Omit<CustomerRecord, 'id'>): Promise<CustomerRecord | null> {
    try {
      if (!this.isConnected) {
        console.log('Database not connected, using localStorage fallback');
      }

      const newCustomer: CustomerRecord = {
        id: Date.now(),
        ...customer,
        updatedAt: new Date().toISOString()
      };

      // Store in localStorage as fallback
      const customers = this.getCustomersFromStorage();
      customers.push(newCustomer);
      localStorage.setItem('customers', JSON.stringify(customers));
      
      console.log('✅ Customer created:', newCustomer.customerId);
      return newCustomer;
    } catch (error) {
      console.error('❌ Failed to create customer:', error);
      return null;
    }
  }

  async getCustomerByEmail(email: string): Promise<CustomerRecord | null> {
    try {
      if (!this.isConnected) {
        console.log('Database not connected, using localStorage fallback');
      }

      const customers = this.getCustomersFromStorage();
      return customers.find(c => c.email === email) || null;
    } catch (error) {
      console.error('❌ Failed to get customer:', error);
      return null;
    }
  }

  private getCustomersFromStorage(): CustomerRecord[] {
    try {
      const stored = localStorage.getItem('customers');
      return stored ? JSON.parse(stored) : [];
    } catch {
      return [];
    }
  }
}

// Database configuration - Update these values for your database
export const dbConfig: DatabaseConfig = {
  host: process.env.DB_HOST || 'localhost',
  port: parseInt(process.env.DB_PORT || '3306'),
  database: process.env.DB_NAME || 'phone_repair_db',
  username: process.env.DB_USER || 'root',
  password: process.env.DB_PASSWORD || ''
};

// Create database service instance
export const db = new DatabaseService(dbConfig);

// Initialize database connection
export const initializeDatabase = async (): Promise<boolean> => {
  console.log('🔌 Initializing database connection...');
  const connected = await db.connect();
  
  if (connected) {
    console.log('✅ Database service ready');
    
    // Create default technician accounts if they don't exist
    const defaultTechnicians = [
      { employeeId: 'TECH001', name: 'Ahmad Rahman', level: 'Senior' as const, password: 'tech123' },
      { employeeId: 'TECH002', name: 'Siti Nurhaliza', level: 'Junior' as const, password: 'tech456' },
      { employeeId: 'ADMIN001', name: 'Manager Ali', level: 'Manager' as const, password: 'admin123' },
      { employeeId: 'ADAM001', name: 'ADAM IMRAN BIN NORAFZAN', level: 'Senior' as const, password: 'test123' }
    ];

    for (const tech of defaultTechnicians) {
      const existing = await db.getTechnicianByEmployeeId(tech.employeeId);
      if (!existing) {
        await db.createTechnician({
          ...tech,
          isActive: true,
          createdAt: new Date().toISOString()
        });
      }
    }
  } else {
    console.log('⚠️ Database connection failed, using localStorage fallback');
  }
  
  return connected;
};