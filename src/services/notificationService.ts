import { EventEmitter } from 'events';
import { logger } from '../utils/logger';

const notificationEmitter = new EventEmitter();

export const notificationService = {
  async sendNotification(notification) {
    try {
      notificationEmitter.emit('notification', notification);
      logger.info('Notification sent:', notification);
    } catch (error) {
      logger.error('Error sending notification:', error);
      throw new Error('Could not send notification');
    }
  },

  onNotification(callback) {
    notificationEmitter.on('notification', callback);
  }
};