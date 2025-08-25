import React from 'react';

interface NotificationProps {
  title: string;
  description: string;
  onClose: () => void;
}

const Notification: React.FC<NotificationProps> = ({ title, description, onClose }) => {
  return (
    <div className="p-4 bg-white shadow-md rounded-md">
      <div className="flex justify-between items-center">
        <div>
          <h4 className="font-bold">{title}</h4>
          <p>{description}</p>
        </div>
        <button onClick={onClose} aria-label="Close notification">&times;</button>
      </div>
    </div>
  );
};

export default Notification;