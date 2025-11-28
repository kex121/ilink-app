import React from 'react';
import { BtcIcon } from '../../components/icons/BtcIcon';
import { ChevronDownIcon } from '../../components/icons/ChevronDownIcon';
import { ConnectWallet } from '../../components/ConnectWallet/ConnectWallet';

type PairAndWalletProps = {
  pair: string;
  leverageLabel: string;
  walletConnected: boolean;
  walletBalance: string;
  onToggleWallet: () => void;
};

export const PairAndWallet: React.FC<PairAndWalletProps> = ({
  pair,
  leverageLabel,
  walletConnected,
  walletBalance,
  onToggleWallet,
}) => {
  return (
    <section className='mt-2'>
      <div className='flex items-stretch justify-between gap-3'>
        <div className='relative h-11 rounded-2xl overflow-hidden bg-[#111111] border border-neutral-700'>
          <button
            type='button'
            className='cursor-pointer h-full inline-flex items-center gap-1 px-3 text-[11px] font-medium text-neutral-200 bg-[#222222] hover:bg-neutral-900 transition'
          >
            <BtcIcon />

            <span>{pair}</span>

            <span className='text-[10px] text-neutral-400/70 ml-1'>
              {leverageLabel}
            </span>

            <ChevronDownIcon className='h-3.5 w-3.5 text-neutral-500' />
          </button>
        </div>

        <div className='h-11 rounded-2xl overflow-hidden'>
          <button
            type='button'
            onClick={onToggleWallet}
            className='h-full cursor-pointer'
          >
            <ConnectWallet
              connected={walletConnected}
              balance={walletBalance}
            />
          </button>
        </div>
      </div>
    </section>
  );
};
