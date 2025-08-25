import nodemailer from 'nodemailer';
import { logger } from '../utils/logger';

const transporter = nodemailer.createTransport({
  host: process.env.SMTP_HOST,
  port: Number(process.env.SMTP_PORT),
  secure: false, // use SSL
  auth: {
    user: process.env.SMTP_USER,
    pass: process.env.SMTP_PASS
  }
});

export const emailService = {
  async sendEmail({ to, subject, text, html }) {
    try {
      const info = await transporter.sendMail({
        from: process.env.SMTP_USER,
        to,
        subject,
        text,
        html
      });
      logger.info('Email sent:', info.response);
    } catch (error) {
      logger.error('Error sending email:', error);
      throw new Error('Could not send email');
    }
  }
};