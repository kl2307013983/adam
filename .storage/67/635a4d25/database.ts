// Database configuration and connection utilities
export interface DatabaseConfig {
  host: string;
  port: number;
  database: string;
  username: string;
  password: string;
}

// Default database configuration
export const defaultDbConfig: DatabaseConfig = {
  host: 'localhost',
  port: 3306, // MySQL default port
  database: 'phone_repair_db',
  username: 'root',
  password: ''
};

// Database connection class
export class DatabaseConnection {
  private config: DatabaseConfig;
  private isConnected: boolean = false;

  constructor(config: DatabaseConfig = defaultDbConfig) {
    this.config = config;
  }

  // Simulate database connection (replace with actual database library)
  async connect(): Promise<boolean> {
    try {
      console.log(`Connecting to database: ${this.config.host}:${this.config.port}/${this.config.database}`);
      
      // In a real application, you would use a database library like:
      // - mysql2 for MySQL
      // - pg for PostgreSQL
      // - sqlite3 for SQLite
      // - mongodb for MongoDB
      
      // Simulate connection delay
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      this.isConnected = true;
      console.log('Database connected successfully');
      return true;
    } catch (error) {
      console.error('Database connection failed:', error);
      this.isConnected = false;
      return false;
    }
  }

  async disconnect(): Promise<void> {
    if (this.isConnected) {
      console.log('Disconnecting from database...');
      this.isConnected = false;
    }
  }

  getConnectionStatus(): boolean {
    return this.isConnected;
  }

  // Execute SQL query (mock implementation)
  async query(sql: string, params: any[] = []): Promise<any> {
    if (!this.isConnected) {
      throw new Error('Database not connected');
    }

    console.log('Executing query:', sql, params);
    
    // Mock query execution
    // In a real application, this would execute the actual SQL query
    return {
      success: true,
      data: [],
      message: 'Query executed successfully (mock)'
    };
  }
}

// Database tables schema
export const createTablesSQL = `
-- Users table for customers
CREATE TABLE IF NOT EXISTS users (
  id INT AUTO_INCREMENT PRIMARY KEY,
  full_name VARCHAR(255) NOT NULL,
  email VARCHAR(255) UNIQUE NOT NULL,
  phone VARCHAR(20) NOT NULL,
  password_hash VARCHAR(255) NOT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);

-- Technicians table for staff
CREATE TABLE IF NOT EXISTS technicians (
  id INT AUTO_INCREMENT PRIMARY KEY,
  employee_id VARCHAR(50) UNIQUE NOT NULL,
  full_name VARCHAR(255) NOT NULL,
  level ENUM('Junior', 'Senior', 'Manager') DEFAULT 'Junior',
  password_hash VARCHAR(255) NOT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);

-- Bookings table
CREATE TABLE IF NOT EXISTS bookings (
  id INT AUTO_INCREMENT PRIMARY KEY,
  booking_id VARCHAR(20) UNIQUE NOT NULL,
  customer_name VARCHAR(255) NOT NULL,
  email VARCHAR(255) NOT NULL,
  phone VARCHAR(20) NOT NULL,
  address TEXT NOT NULL,
  state VARCHAR(100) NOT NULL,
  city VARCHAR(100) NOT NULL,
  postcode VARCHAR(10) NOT NULL,
  service_location ENUM('shop_visit', 'pickup_delivery', 'onsite_repair') NOT NULL,
  device_brand VARCHAR(100) NOT NULL,
  device_model VARCHAR(100) NOT NULL,
  repair_type VARCHAR(100) NOT NULL,
  screen_type VARCHAR(50),
  description TEXT,
  appointment_date DATE NOT NULL,
  appointment_time TIME NOT NULL,
  total_price DECIMAL(10, 2) NOT NULL,
  status ENUM('pending_approval', 'approved', 'in_progress', 'completed', 'cancelled') DEFAULT 'pending_approval',
  assigned_technician_id INT,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  FOREIGN KEY (assigned_technician_id) REFERENCES technicians(id)
);

-- Insert default technicians
INSERT IGNORE INTO technicians (employee_id, full_name, level, password_hash) VALUES
('TECH001', 'Ahmad Rahman', 'Senior', '$2b$10$hash1'),
('TECH002', 'Siti Nurhaliza', 'Junior', '$2b$10$hash2'),
('ADMIN001', 'Manager Ali', 'Manager', '$2b$10$hash3'),
('ADAM001', 'ADAM IMRAN BIN NORAFZAN', 'Senior', '$2b$10$hash4');
`;

// Singleton database instance
export const db = new DatabaseConnection();