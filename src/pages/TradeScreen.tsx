import React, { useEffect, useState } from 'react';
import { Header } from '../components/Layout/Header';
import { BottomNav } from '../components/Layout/BottomNav';
import { PriceChart } from '../components/Chart/PriceChart';
import {
  buildInitialSeries,
  usePriceFeed,
  type Point,
  type Timeframe,
} from '../components/Chart/usePriceFeed';
import { ConnectWallet } from '../components/ConnectWallet/ConnectWallet';
import { BtcIcon } from '../components/icons/BtcIcon';
import { ChevronDownIcon } from '../components/icons/ChevronDownIcon';
import { PositionPanel } from '../components/Trade/PositionPanel';

const timeframes: Timeframe[] = ['15S', '1M', '1H', '1D'];
const pair = 'BTCDEGEN/USDC';

export const TradeScreen: React.FC = () => {
  const [tf, setTf] = useState<Timeframe>('1M');
  const [data, setData] = useState<Point[]>(() => buildInitialSeries('1M'));

  const [lastPrice, setLastPrice] = useState<number | null>(null);

  const [walletConnected, setWalletConnected] = useState(false);
  const [walletBalance] = useState('15,000.00');

  useEffect(() => {
    const last = data[data.length - 1]?.y ?? 0;
    setData(buildInitialSeries(tf, last));
  }, [tf]);

  useEffect(() => {
    if (data.length) {
      setLastPrice(data[data.length - 1].y);
    }
  }, [data]);

  usePriceFeed(tf, data, setData);

  const handleFavorite = () => {
    alert('Вы добавили в избранное!');
  };

  const handleSettings = () => {
    alert('Настройки');
  };

  const toggleWallet = () => {
    setWalletConnected((prev) => !prev);
  };

  return (
    <div className='flex h-full flex-col bg-[#1B1B1B]'>
      <div className='px-4 pt-4 pb-3 bg-[#222222] border-b border-[#1a1d23]'>
        <Header />
      </div>

      <main className='flex-1 px-4 pb-2 flex flex-col gap-3 bg-[#1B1B1B]'>
        <section className='mt-2'>
          <div className='flex items-stretch justify-between gap-3'>
            <div className='relative h-11 rounded-2xl overflow-hidden bg-[#111111] border border-neutral-700 '>
              <button
                type='button'
                className='cursor-pointer h-full inline-flex items-center gap-1 px-3 text-[11px] font-medium text-neutral-200 bg-[#222222] hover:bg-neutral-900 transition'
              >
                <BtcIcon />

                <span>{pair}</span>

                <span className='text-[10px] text-neutral-400/70 ml-1'>
                  100x
                </span>

                <ChevronDownIcon className='h-3.5 w-3.5 text-neutral-500' />
              </button>
            </div>

            <div className='h-11 rounded-2xl overflow-hidden'>
              <div onClick={toggleWallet} className='h-full cursor-pointer'>
                <ConnectWallet
                  connected={walletConnected}
                  balance={walletBalance}
                />
              </div>
            </div>
          </div>
        </section>

        <section className='mt-1'>
          <div className='flex items-baseline justify-between mb-1'>
            <div className='flex items-baseline gap-2'>
              <span className='text-[28px] font-semibold leading-none'>
                {lastPrice !== null
                  ? lastPrice.toLocaleString('en-US', {
                      minimumFractionDigits: 2,
                      maximumFractionDigits: 2,
                    })
                  : '—'}
              </span>
              <span className='mt-1 text-xs text-emerald-400'>+2,3%</span>
            </div>

            <div className='flex items-center gap-1'>
              <button
                onClick={handleFavorite}
                className='w-8 h-8 rounded-lg bg-[#1a1d23] flex items-center justify-center hover:bg-[#252a34] transition'
                title='В избранное'
              >
                <img src='/icons/like.svg' alt='Favorite' className='w-4 h-4' />
              </button>

              <button
                onClick={handleSettings}
                className='w-8 h-8 rounded-lg bg-[#1a1d23] flex items-center justify-center hover:bg-[#252a34] transition'
                title='Настройки'
              >
                <img
                  src='/icons/settings.svg'
                  alt='Settings'
                  className='w-4 h-4'
                />
              </button>
            </div>
          </div>
          <PriceChart
            data={data}
            onPriceChange={(price: number) => setLastPrice(price)}
          />{' '}
        </section>

        <section className='mt-1'>
          <div className='flex w-full gap-1.5 text-[11px]'>
            {timeframes.map((item) => {
              const isActive = tf === item;
              return (
                <button
                  key={item}
                  onClick={() => setTf(item)}
                  className={
                    'flex-1 py-1.5 rounded-lg border border-transparent text-center transition ' +
                    (isActive
                      ? 'bg-[#F4A42C0D] text-[#F4A42C] border-[#F4A42C33]'
                      : 'bg-[#222222] text-neutral-400 hover:bg-[#2b2b2b]')
                  }
                >
                  {item}
                </button>
              );
            })}
          </div>
        </section>
      </main>

      <div className='bg-[#222222] px-4 pt-2 pb-1'>
        <PositionPanel />

        <footer className='mt-2'>
          <BottomNav active='trade' />
        </footer>
      </div>
    </div>
  );
};
