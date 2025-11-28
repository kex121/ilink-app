import React, { useState } from 'react';
import { ChevronDownIcon } from '../icons/ChevronDownIcon';

export const PositionPanel: React.FC = () => {
  const [positionOpen, setPositionOpen] = useState(false);

  return (
    <div className="bg-[#222222] px-4 pt-2 pb-1">
      <section className="rounded-2xl bg-[#222222] px-3 py-2 text-xs text-neutral-300">
        <div className="flex items-center justify-between">
          <span className="text-[11px] text-neutral-500">
            Position details
          </span>

          <div className="flex items-center gap-2">
            <button
              type="button"
              className="px-3 py-1 rounded-lg bg-[#262626] text-[11px] text-neutral-100"
            >
              Margin $10
            </button>

            <button
              type="button"
              className="px-3 py-1 rounded-lg bg-[#262626] text-[11px] text-neutral-100"
            >
              Leverage 10x
            </button>

            <button
              type="button"
              onClick={() => setPositionOpen((v) => !v)}
              className="w-7 h-7 flex items-center justify-center rounded-full hover:bg-[#151821] transition cursor-pointer"
            >
              <ChevronDownIcon
                className={
                  'w-3 h-3 text-neutral-400 transition-transform ' +
                  (positionOpen ? 'rotate-180' : 'rotate-0')
                }
              />
            </button>
          </div>
        </div>

        {positionOpen && (
          <div className="mt-3 flex flex-col gap-2">
            <div className="flex items-end justify-between">
              <div className="flex flex-col gap-0.5">
                <span className="text-[11px] text-neutral-500">Size</span>
                <span className="text-sm font-medium">0.015 BTC</span>
              </div>
              <div className="flex flex-col gap-0.5 items-end">
                <span className="text-[11px] text-neutral-500">
                  PnL (ROE)
                </span>
                <span className="text-sm font-medium text-emerald-400">
                  +42.30 USDT (+12.4%)
                </span>
              </div>
            </div>

            <div className="flex items-center justify-between">
              <div className="flex flex-col gap-0.5">
                <span className="text-[11px] text-neutral-500">Entry</span>
                <span className="text-[12px]">112,800.00</span>
              </div>
              <div className="flex flex-col gap-0.5 items-end">
                <span className="text-[11px] text-neutral-500">
                  Liq. price
                </span>
                <span className="text-[12px] text-red-400">98,420.50</span>
              </div>
            </div>
          </div>
        )}
      </section>

      <section className="mt-2 flex gap-2 text-sm">
        <button className="flex-1 rounded-xl py-3 font-semibold bg-[#97FCA61A] text-[#97FCA6] cursor-pointer">
          Long
        </button>
        <button className="flex-1 rounded-xl py-3 font-semibold bg-[#FF583A1A] text-[#FF583A] cursor-pointer">
          Short
        </button>
      </section>
    </div>
  );
};
