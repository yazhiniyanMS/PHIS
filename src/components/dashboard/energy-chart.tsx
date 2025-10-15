'use client';

import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid } from 'recharts';
import { ChartTooltip, ChartTooltipContent, ChartContainer } from '@/components/ui/chart';

type EnergyChartProps = {
  energyLevels: number[];
  confidenceScore: number;
};

export function EnergyChart({ energyLevels, confidenceScore }: EnergyChartProps) {
  const chartData = energyLevels.map((level, index) => ({
    hour: `+${index + 1}h`,
    energy: level,
  }));

  const chartConfig = {
    energy: {
      label: 'Energy',
      color: 'hsl(var(--primary))',
    },
  };

  return (
    <div className="h-48 w-full">
      <ChartContainer config={chartConfig} className="w-full h-full">
        <ResponsiveContainer>
          <BarChart data={chartData} margin={{ top: 5, right: 5, left: -20, bottom: 5 }}>
            <CartesianGrid vertical={false} strokeDasharray="3 3" stroke="hsl(var(--border) / 0.5)" />
            <XAxis dataKey="hour" tickLine={false} axisLine={false} tickMargin={8} fontSize={12} />
            <YAxis
              tickLine={false}
              axisLine={false}
              tickMargin={8}
              domain={[0, 100]}
              tickFormatter={(value) => `${value}%`}
            />
            <ChartTooltip
              cursor={false}
              content={<ChartTooltipContent indicator="dot" />}
            />
            <Bar dataKey="energy" fill="var(--color-energy)" radius={4} />
          </BarChart>
        </ResponsiveContainer>
      </ChartContainer>
       <p className="text-xs text-muted-foreground text-center mt-2">
        AI Confidence: {(confidenceScore * 100).toFixed(0)}%
      </p>
    </div>
  );
}
