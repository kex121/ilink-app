import React, { useEffect } from 'react';
import Chart from 'react-apexcharts';
import type { Point } from './usePriceFeed';
import { LiveNews } from '../LiveNews/LiveNews';

interface Props {
  data: Point[];
    onPriceChange?: (price: number) => void;

}

export const PriceChart: React.FC<Props> = ({ data, onPriceChange }) => {
  const ys = data.map((p) => p.y);
  const minY = Math.min(...ys);
  const maxY = Math.max(...ys);
  const range = maxY - minY || 1;

  const scaledRange = range / 0.7;
  const yMax = maxY + scaledRange * 0.05;
  const yMin = yMax - scaledRange - 10;

   useEffect(() => {
    if (!data.length || !onPriceChange) return;
    onPriceChange(data[data.length - 1].y);
  }, [data, onPriceChange]);

  return (
    <div className='relative h-64 w-full rounded-2xl overflow-hidden'>
      <Chart
        type='area'
        height='100%'
        width='100%'
        series={[{ name: 'Price', data }]}
        options={{
          chart: {
            toolbar: { show: false },
            background: '#1B1B1B',
            zoom: { enabled: false },
            animations: { enabled: false },
            parentHeightOffset: 0,
          },
          grid: {
            show: true,
            borderColor: '#1f2933',
            strokeDashArray: 3,
            padding: {
              top: 10,
              bottom: 0,
              left: 0,
              right: 0,
            },
          },
          xaxis: {
            type: 'datetime',
            labels: {
              style: { colors: '#6b7280', fontSize: '10px' },
            },
            axisBorder: { show: false },
            axisTicks: { show: false },
            crosshairs: { show: false },
          },
          yaxis: {
            opposite: true,
            min: yMin,
            max: yMax,
            labels: {
              style: { colors: '#6b7280', fontSize: '10px' },
              formatter: (v: number) => v.toFixed(0),
            },
            crosshairs: {
              show: true,
              position: 'back',
              stroke: {
                color: '#97FCA6',
                width: 1,
                dashArray: 3,
              },
            },
            tooltip: { enabled: true },
          },

          dataLabels: { enabled: false },
          stroke: {
            curve: 'smooth',
            width: 2,
            colors: ['#ECBD75'],
          },
          fill: {
            type: 'gradient',
            gradient: {
              shade: 'dark',
              type: 'vertical',
              gradientToColors: ['#ECBD75'],
              stops: [10, 100],
              colorStops: [
                {
                  offset: 10,
                  color: '#ECBD751A',
                  opacity: 1,
                },
                {
                  offset: 100,
                  color: '#ECBD7500',
                  opacity: 1,
                },
              ],
              opacityFrom: 1,
              opacityTo: 1,
            },
          },

          tooltip: { theme: 'dark' },
        }}
      />

      <LiveNews />
    </div>
  );
};
