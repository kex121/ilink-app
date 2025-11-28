import { useState } from 'react';

export function useWallet() {
  const [connected, setConnected] = useState(false);
  const [balance, setBalance] = useState(0);

  const connect = () => {
    setConnected(true);
    setBalance(150000);
  };

  const disconnect = () => {
    setConnected(false);
    setBalance(0);
  };

  return { connected, balance, connect, disconnect };
}
