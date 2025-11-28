import React from 'react';

type WalletSelectProps = {
  connected: boolean;
  balance: string;
};

export const ConnectWallet: React.FC<WalletSelectProps> = ({
  connected,
  balance,
}) => {
  if (!connected) {
    return (
      <button
        type='button'
        className='h-full px-4 flex items-center justify-center text-[11px] font-medium text-[#97FCA6] rounded-2xl bg-[radial-gradient(circle_at_0%_0%,#3A6847_0%,#2A2A1A_35%,#181818_100%)]'
      >
        Connect Wallet
      </button>
    );
  }

  return (
    <button
      type='button'
      className='h-full flex items-center gap-2 pl-3 pr-4 bg-[#222222] text-[11px] text-neutral-100'
    >
      <span className='inline-flex items-center justify-center w-6 h-6 rounded-full bg-[#2775CA]'>
        <svg
          width='16'
          height='16'
          viewBox='0 0 16 16'
          fill='none'
          xmlns='http://www.w3.org/2000/svg'
        >
          <path
            d='M8 16C12.4334 16 16 12.4334 16 8C16 3.56664 12.4334 0 8 0C3.56664 0 0 3.56664 0 8C0 12.4334 3.56664 16 8 16Z'
            fill='#2775CA'
          />
        </svg>
      </span>

      <span className='text-[12px] font-semibold'>$ {balance}</span>

      <span className='ml-1 flex items-center'>
        <svg
          className='w-3 h-3 text-neutral-400'
          viewBox='0 0 20 20'
          fill='currentColor'
        >
          <path
            fillRule='evenodd'
            d='M5.23 7.21a.75.75 0 011.06.02L10 10.94l3.71-3.71a.75.75 0 111.06 1.06l-4.24 4.25a.75.75 0 01-1.06 0L5.21 8.29a.75.75 0 01.02-1.08z'
            clipRule='evenodd'
          />
        </svg>
      </span>
    </button>
  );
};
