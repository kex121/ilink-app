import { useEffect, useState } from 'react';
import {
  buildInitialSeries,
  usePriceFeed,
  type Point,
  type Timeframe,
} from '../../components/Chart/usePriceFeed';

export const useTradeChart = (initialTf: Timeframe = '1M') => {
  const [tf, setTf] = useState<Timeframe>(initialTf);
  const [data, setData] = useState<Point[]>(() =>
    buildInitialSeries(initialTf),
  );
  const [lastPrice, setLastPrice] = useState<number | null>(null);

  usePriceFeed(tf, data, setData);

  useEffect(() => {
    if (data.length) {
      setLastPrice(data[data.length - 1].y);
    }
  }, [data]);

  return { tf, setTf, data, lastPrice, setLastPrice };
};
