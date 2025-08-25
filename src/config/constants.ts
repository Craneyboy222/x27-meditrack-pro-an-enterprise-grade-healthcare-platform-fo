export const APP_NAME = 'MediTrack Pro';
export const SUPPORTED_LANGUAGES = ['en', 'es', 'fr'];
export const DEFAULT_LANGUAGE = 'en';
export const MAX_LOGIN_ATTEMPTS = 5;
export const JWT_SECRET = process.env.JWT_SECRET || 'default_jwt_secret';
export const JWT_EXPIRATION = '1h';
export const PASSWORD_SALT_ROUNDS = 12;
export const TELEHEALTH_VIDEO_TIMEOUT = 60; // in minutes