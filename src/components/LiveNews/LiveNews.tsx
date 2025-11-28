import React, { useEffect, useState } from 'react';

type NewsItem = {
  id: number;
  name: string;
  time: string;
  text: string;
};

const NEWS: NewsItem[] = [
  { id: 1, name: 'Dany',    time: 'Today at 12:32', text: 'Opened Long 10x' },
  { id: 2, name: 'Gabriel', time: 'Today at 12:45', text: 'Opened Short 100x' },
  { id: 3, name: 'Whale',   time: 'Today at 12:50', text: 'Closed Short 75x' },
];

const ITEM_HEIGHT = 32;

export const LiveNews: React.FC = () => {
  const [start, setStart] = useState(0);
  const [offset, setOffset] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setOffset(ITEM_HEIGHT);

      const timeout = setTimeout(() => {
        setStart((prev) => (prev + 1) % NEWS.length);
        setOffset(0);
      }, 800);

      return () => clearTimeout(timeout);
    }, 3200);

    return () => clearInterval(interval);
  }, []);

  const items = [
    NEWS[(start - 1 + NEWS.length) % NEWS.length],
    NEWS[start],
    NEWS[(start + 1) % NEWS.length],
  ];

  return (
    <div className="pointer-events-none absolute left-3 bottom-6 w-44 h-16 overflow-hidden text-[10px]">
      <div
        style={{ transform: `translateY(${offset}px)` }}
        className="flex flex-col gap-1 transition-transform duration-800 ease-out"
      >
        {items.map((item, idx) => (
          <div
            key={item.id}
            className={
              idx === 0
                ? 'opacity-20'
                : idx === 1
                ? 'opacity-100'
                : 'opacity-60'
            }
          >
            <div className="flex items-center gap-1 leading-tight">
              <span className="font-semibold text-[#FF8000] truncate">
                {item.name}
              </span>
              <span className="text-[9px] text-white/50 truncate">
                {item.time}
              </span>
            </div>
            <div className="mt-0.5 text-[10px] truncate">
              {item.text}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
