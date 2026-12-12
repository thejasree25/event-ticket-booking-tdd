
import mysql from 'mysql2/promise';
import dotenv from 'dotenv';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const currentDir = path.dirname(fileURLToPath(import.meta.url));

dotenv.config({
  path: path.resolve(currentDir, '../.env'),
  override: true,
});

const dbConfig = {
  host: process.env.DB_HOST || 'localhost',
  port: Number(process.env.DB_PORT || 3306),
  user: process.env.DB_USER || 'root',
  password: process.env.DB_PASSWORD || 'MySQL@1234',
  allowPublicKeyRetrieval: true,
};

const databaseName = (
  process.env.DB_NAME || 'event_ticket_booking'
).replace(/`/g, '');

export const pool = mysql.createPool({
  ...dbConfig,
  database: databaseName,
  waitForConnections: true,
  connectionLimit: 10,
  namedPlaceholders: true,
  decimalNumbers: true,
  timezone: 'Z',
});

export async function initDatabase() {
  const connection = await mysql.createConnection(dbConfig);

  try {
    await connection.query(
      `CREATE DATABASE IF NOT EXISTS \`${databaseName}\`
       CHARACTER SET utf8mb4
       COLLATE utf8mb4_unicode_ci`
    );
  } finally {
    await connection.end();
  }

  await pool.query(`
    CREATE TABLE IF NOT EXISTS users (
      id BIGINT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
      name VARCHAR(120) NOT NULL,
      email VARCHAR(190) NOT NULL UNIQUE,
      password_hash VARCHAR(255) NOT NULL,
      role ENUM('customer', 'admin') NOT NULL DEFAULT 'customer',
      created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP
    ) ENGINE=InnoDB
  `);

  await pool.query(`
    CREATE TABLE IF NOT EXISTS events (
      id BIGINT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
      event_code VARCHAR(40) NOT NULL UNIQUE,
      name VARCHAR(180) NOT NULL,
      description TEXT,
      venue VARCHAR(180) NOT NULL,
      category ENUM(
        'concert', 'conference', 'sports',
        'theatre', 'workshop', 'other'
      ) NOT NULL DEFAULT 'other',
      starts_at DATETIME NOT NULL,
      ticket_price DECIMAL(10,2) NOT NULL,
      seats_available INT UNSIGNED NOT NULL DEFAULT 0,
      image_url TEXT,
      created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
      updated_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP
        ON UPDATE CURRENT_TIMESTAMP,
      INDEX idx_event_start(starts_at),
      INDEX idx_event_category(category)
    ) ENGINE=InnoDB
  `);

  await pool.query(`
    CREATE TABLE IF NOT EXISTS bookings (
      id BIGINT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
      user_id BIGINT UNSIGNED NOT NULL,
      event_id BIGINT UNSIGNED NOT NULL,
      tickets INT UNSIGNED NOT NULL,
      unit_price DECIMAL(10,2) NOT NULL,
      total_price DECIMAL(10,2) NOT NULL,
      status ENUM('confirmed', 'cancelled')
        NOT NULL DEFAULT 'confirmed',
      booked_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
      cancelled_at DATETIME NULL,
      CONSTRAINT fk_booking_user
        FOREIGN KEY (user_id) REFERENCES users(id),
      CONSTRAINT fk_booking_event
        FOREIGN KEY (event_id) REFERENCES events(id),
      INDEX idx_booking_user(user_id),
      INDEX idx_booking_event(event_id)
    ) ENGINE=InnoDB
  `);

  console.log('Database initialized successfully.');
}
