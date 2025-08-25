import React, { useState } from 'react';

interface AccordionProps {
  items: { title: string; content: React.ReactNode }[];
}

const Accordion: React.FC<AccordionProps> = ({ items }) => {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  const toggleIndex = (index: number) => {
    setActiveIndex(activeIndex === index ? null : index);
  };

  return (
    <div>
      {items.map((item, index) => (
        <div key={index}>
          <button
            onClick={() => toggleIndex(index)}
            className="w-full text-left p-2 bg-gray-100 hover:bg-gray-200"
          >
            {item.title}
          </button>
          {activeIndex === index && <div className="p-2 border-t">{item.content}</div>}
        </div>
      ))}
    </div>
  );
};

export default Accordion;
