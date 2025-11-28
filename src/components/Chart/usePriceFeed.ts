import { useEffect, useRef } from 'react';

export type Timeframe = '15S' | '1M' | '1H' | '1D';
export type Point = { x: number; y: number };

const CFG: Record<Timeframe, { step: number; window: number }> = {
  '15S': { step: 2000, window: 40 * 1000 },
  '1M': { step: 4000, window: 120 * 1000 },
  '1H': { step: 15000, window: 15 * 60 * 1000 },
  '1D': { step: 60 * 60 * 1000, window: 7 * 24 * 60 * 60 * 1000 },
};

export function buildInitialSeries(
  timeframe: Timeframe,
  basePrice = 15000,
): Point[] {
  const { step, window } = CFG[timeframe];
  const now = Date.now();
  const start = now - window;
  const count = Math.floor(window / step);

  const arr: Point[] = [];
  let t = start;
  let price = basePrice;

  for (let i = 0; i <= count; i++) {
    price += (Math.random() - 0.5) * 4;
    arr.push({ x: t, y: Number(price.toFixed(2)) });
    t += step;
  }
  return arr;
}

export function usePriceFeed(
  timeframe: Timeframe,
  data: Point[],
  setData: (next: Point[]) => void,
) {
  const dataRef = useRef<Point[]>(data);
  const baseRef = useRef<number>(data[data.length - 1]?.y ?? 15000);

  useEffect(() => {
    dataRef.current = data;
    if (data.length) baseRef.current = data[data.length - 1].y;
  }, [data]);

  useEffect(() => {
    const { step, window } = CFG[timeframe];

    const id = setInterval(() => {
      const current = dataRef.current;
      if (!current.length) return;

      const last = current[current.length - 1];
      const nextTime = last.x + step;

      let price = baseRef.current;
      price += (Math.random() - 0.5) * 4;
      baseRef.current = price;

      const nextPoint: Point = {
        x: nextTime,
        y: Number(price.toFixed(2)),
      };

      const limit = nextTime - window;
      const updated = [...current, nextPoint].filter((p) => p.x >= limit);

      dataRef.current = updated;
      setData(updated);
    }, step);

    return () => clearInterval(id);
  }, [timeframe, setData]);
}
