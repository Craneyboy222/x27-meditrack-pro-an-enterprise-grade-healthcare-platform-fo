import React from 'react';

interface TimelineEvent {
  date: string;
  title: string;
  description: string;
}

interface TimelineProps {
  events: TimelineEvent[];
}

const Timeline: React.FC<TimelineProps> = ({ events }) => {
  return (
    <div className="relative">
      {events.map((event, index) => (
        <div key={index} className="mb-8 flex items-center">
          <div className="flex-shrink-0 w-2 h-2 bg-blue-600 rounded-full" />
          <div className="ml-4">
            <h4 className="text-lg font-semibold">{event.title}</h4>
            <p className="text-sm text-gray-500">{event.date}</p>
            <p className="text-gray-700">{event.description}</p>
          </div>
        </div>
      ))}
    </div>
  );
};

export default Timeline;
