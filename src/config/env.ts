import dotenv from 'dotenv';
dotenv.config();

export const ENVIRONMENT = process.env.NODE_ENV || 'development';
export const PORT = process.env.PORT || 3000;
export const DATABASE_URL = process.env.DATABASE_URL || 'postgresql://localhost:5432/meditrack';
export const REDIS_URL = process.env.REDIS_URL || 'redis://localhost:6379';
export const TELEHEALTH_SERVICE_URL = process.env.TELEHEALTH_SERVICE_URL || 'https://telehealth.example.com';
export const INSURANCE_API_URL = process.env.INSURANCE_API_URL || 'https://insurance.example.com/api';