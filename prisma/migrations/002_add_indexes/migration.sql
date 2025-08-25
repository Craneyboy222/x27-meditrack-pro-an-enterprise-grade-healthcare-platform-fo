CREATE INDEX idx_user_email ON Users(email);
CREATE INDEX idx_appointment_date ON Appointments(appointment_date);
CREATE INDEX idx_message_sender_receiver ON Messages(sender_id, receiver_id);