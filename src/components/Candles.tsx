import { useEffect, useRef } from "react";
import { createChart, CandlestickSeries, type IChartApi } from "lightweight-charts";

interface Candle {
  time: string;
  open: number;
  high: number;
  low: number;
  close: number;
}

export function Candles({ data, className }: { data: Candle[]; className?: string }) {
  const containerRef = useRef<HTMLDivElement>(null);
  const chartRef = useRef<IChartApi | null>(null);

  useEffect(() => {
    if (!containerRef.current) return;

    const chart = createChart(containerRef.current, {
      layout: {
        background: { color: "transparent" },
        textColor: "#6B6B7B",
        fontFamily: "JetBrains Mono, monospace",
        fontSize: 11,
      },
      grid: {
        vertLines: { color: "rgba(31,31,46,0.5)" },
        horzLines: { color: "rgba(31,31,46,0.5)" },
      },
      rightPriceScale: {
        borderColor: "rgba(31,31,46,0.8)",
      },
      timeScale: {
        borderColor: "rgba(31,31,46,0.8)",
        timeVisible: true,
      },
      crosshair: {
        mode: 1,
        vertLine: { color: "rgba(197,162,62,0.4)", style: 0, width: 1 },
        horzLine: { color: "rgba(197,162,62,0.4)", style: 0, width: 1 },
      },
      width: containerRef.current.clientWidth,
      height: containerRef.current.clientHeight,
    });
    chartRef.current = chart;

    const series = chart.addSeries(CandlestickSeries, {
      upColor: "#00FF9F",
      downColor: "#FF0A3E",
      borderUpColor: "#00FF9F",
      borderDownColor: "#FF0A3E",
      wickUpColor: "#00FF9F",
      wickDownColor: "#FF0A3E",
    });
    series.setData(data as never);
    chart.timeScale().fitContent();

    const ro = new ResizeObserver(() => {
      if (!containerRef.current || !chartRef.current) return;
      chartRef.current.applyOptions({
        width: containerRef.current.clientWidth,
        height: containerRef.current.clientHeight,
      });
    });
    ro.observe(containerRef.current);

    return () => {
      ro.disconnect();
      chart.remove();
      chartRef.current = null;
    };
  }, [data]);

  return <div ref={containerRef} className={className} />;
}

/** Generate synthetic OHLC data for display */
export function makeCandles(count = 80, startPrice = 100, seed = 42): Candle[] {
  let rng = seed;
  const rand = () => {
    rng = (rng * 9301 + 49297) % 233280;
    return rng / 233280;
  };
  const out: Candle[] = [];
  let price = startPrice;
  const now = new Date();
  for (let i = count - 1; i >= 0; i--) {
    const d = new Date(now);
    d.setDate(d.getDate() - i);
    const drift = (rand() - 0.47) * 2.5;
    const open = price;
    const close = price + drift;
    const high = Math.max(open, close) + rand() * 1.5;
    const low = Math.min(open, close) - rand() * 1.5;
    price = close;
    out.push({
      time: d.toISOString().slice(0, 10),
      open: +open.toFixed(2),
      high: +high.toFixed(2),
      low: +low.toFixed(2),
      close: +close.toFixed(2),
    });
  }
  return out;
}
