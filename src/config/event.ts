/* Event configuration */
export const EVENT_CONFIG = {
  maxListeners: 100,
  eventTypes: ['USER_LOGIN', 'USER_LOGOUT', 'APPOINTMENT_CREATED', 'APPOINTMENT_CANCELLED', 'MESSAGE_SENT', 'CLAIM_PROCESSED'],
  errorHandling: {
    logErrors: true,
    notifyAdmin: true,
    adminEmail: 'alerts@meditrackpro.com'
  }
};