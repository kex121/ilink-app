import React from 'react';

type TabId = 'trade' | 'positions' | 'rewards' | 'profile';

type BottomNavProps = {
  active: TabId;
  onChange?: (tab: TabId) => void;
};

export const BottomNav: React.FC<BottomNavProps> = ({ active, onChange }) => {
  const setTab = (tab: TabId) => () => onChange?.(tab);

  return (
    <nav className="h-16 flex items-center justify-around text-[11px] text-neutral-400">
      <button
        type="button"
        onClick={setTab('trade')}
        className="flex flex-col items-center gap-1"
      >
        <span
          className={
            'w-9 h-9 rounded-2xl flex items-center justify-center ' +
            (active === 'trade'
              ? 'bg-gradient-to-br from-lime-300 to-emerald-400'
              : 'bg-[#2b2b2b]')
          }
        >
          <svg
            width="18"
            height="18"
            viewBox="0 0 18 18"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            className={active === 'trade' ? 'text-black' : 'text-neutral-300'}
          >
            <rect x="3" y="4" width="12" height="9" rx="2" fill="currentColor" />
            <path
              d="M4 4L5 2H13L14 4"
              stroke={active === 'trade' ? '#000000' : '#D4D4D4'}
              strokeWidth="1.2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </span>
        <span
          className={
            active === 'trade' ? 'text-white font-medium' : 'text-neutral-500'
          }
        >
          Trade
        </span>
      </button>

      <button
        type="button"
        onClick={setTab('positions')}
        className="flex flex-col items-center gap-1"
      >
        <span
          className={
            'w-9 h-9 rounded-2xl flex items-center justify-center ' +
            (active === 'positions' ? 'bg-[#2b2b2b]' : 'bg-[#1f1f1f]')
          }
        >
          <svg
            width="18"
            height="18"
            viewBox="0 0 18 18"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            className="text-neutral-300"
          >
            <path
              d="M4 11L7 8L10 11L14 7"
              stroke="currentColor"
              strokeWidth="1.3"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <circle cx="4" cy="11" r="1" fill="currentColor" />
            <circle cx="7" cy="8" r="1" fill="currentColor" />
            <circle cx="10" cy="11" r="1" fill="currentColor" />
            <circle cx="14" cy="7" r="1" fill="currentColor" />
          </svg>
        </span>
        <span
          className={
            active === 'positions' ? 'text-white font-medium' : 'text-neutral-500'
          }
        >
          Positions
        </span>
      </button>

      <button
        type="button"
        onClick={setTab('rewards')}
        className="flex flex-col items-center gap-1"
      >
        <span className="relative w-9 h-9 rounded-2xl flex items-center justify-center bg-[#1f1f1f]">
          <svg
            width="16"
            height="18"
            viewBox="0 0 16 18"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            className="text-amber-200"
          >
            <path
              d="M8 1L3.5 6.5C3 7.1 2.75 7.7 2.75 8.5C2.75 10.71 4.57 12.5 8 16C11.43 12.5 13.25 10.71 13.25 8.5C13.25 7.7 13 7.1 12.5 6.5L8 1Z"
              fill="currentColor"
            />
          </svg>
          {active === 'rewards' && (
            <span className="absolute -top-1 px-2 py-0.5 rounded-full bg-[#5C3A1B] text-[9px] text-amber-200">
              345,29k
            </span>
          )}
        </span>
        <span
          className={
            active === 'rewards' ? 'text-white font-medium' : 'text-neutral-500'
          }
        >
          Rewards
        </span>
      </button>

      <button
        type="button"
        onClick={setTab('profile')}
        className="flex flex-col items-center gap-1"
      >
        <span
          className={
            'w-9 h-9 rounded-2xl flex items-center justify-center ' +
            (active === 'profile' ? 'bg-[#2b2b2b]' : 'bg-[#1f1f1f]')
          }
        >
          <svg
            width="18"
            height="18"
            viewBox="0 0 18 18"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            className="text-neutral-300"
          >
            <circle cx="9" cy="6" r="3" fill="currentColor" />
            <path
              d="M4 14C5 12.5 6.5 11.75 9 11.75C11.5 11.75 13 12.5 14 14"
              stroke="currentColor"
              strokeWidth="1.3"
              strokeLinecap="round"
            />
          </svg>
        </span>
        <span
          className={
            active === 'profile' ? 'text-white font-medium' : 'text-neutral-500'
          }
        >
          Profile
        </span>
      </button>
    </nav>
  );
};
