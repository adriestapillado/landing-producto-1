"use client";

import React from 'react';
import {
    LineChart,
    Line,
    XAxis,
    YAxis,
    CartesianGrid,
    Tooltip,
    ResponsiveContainer,
    Area,
    AreaChart
} from 'recharts';
import styles from './PriceMonitor.module.css';
import { TrendingDown, TrendingUp, Minus } from 'lucide-react';

interface PricePoint {
    date: string;
    price: number;
}

interface PriceMonitorProps {
    history: PricePoint[];
    currentPrice: string;
    originalPrice?: string;
}

export default function PriceMonitor({ history, currentPrice, originalPrice }: PriceMonitorProps) {
    const latestPrice = history[history.length - 1]?.price;
    const previousPrice = history[history.length - 2]?.price;

    let trend = 'stable';
    if (latestPrice < previousPrice) trend = 'down';
    if (latestPrice > previousPrice) trend = 'up';

    const formatCurrency = (value: number) => {
        return `€${value.toFixed(2)}`;
    };

    const formatDate = (dateStr: string) => {
        const date = new Date(dateStr);
        return date.toLocaleDateString('es-ES', { day: '2-digit', month: 'short' });
    };

    const minPrice = Math.min(...history.map(p => p.price));
    const maxPrice = Math.max(...history.map(p => p.price));
    const priceRange = maxPrice - minPrice;
    const yDomain = [
        Math.floor(minPrice - (priceRange * 0.2 || 10)),
        Math.ceil(maxPrice + (priceRange * 0.2 || 10))
    ];

    return (
        <div className={styles.container}>
            <div className={styles.header}>
                <div className={styles.priceInfo}>
                    <span className={styles.currentPrice}>{currentPrice}</span>
                    {originalPrice && (
                        <span className={styles.originalPrice}>{originalPrice}</span>
                    )}
                </div>

                <div className={`${styles.trend} ${styles[trend]}`}>
                    {trend === 'down' && <TrendingDown size={18} />}
                    {trend === 'up' && <TrendingUp size={18} />}
                    {trend === 'stable' && <Minus size={18} />}
                    <span>
                        {trend === 'down' && 'Precio en descenso'}
                        {trend === 'up' && 'Precio al alza'}
                        {trend === 'stable' && 'Precio estable'}
                    </span>
                </div>
            </div>

            <div className={styles.chartWrapper}>
                <ResponsiveContainer width="100%" height={200}>
                    <AreaChart data={history}>
                        <defs>
                            <linearGradient id="colorPrice" x1="0" y1="0" x2="0" y2="1">
                                <stop offset="5%" stopColor="var(--cta)" stopOpacity={0.3} />
                                <stop offset="95%" stopColor="var(--cta)" stopOpacity={0} />
                            </linearGradient>
                        </defs>
                        <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="rgba(255,255,255,0.05)" />
                        <XAxis
                            dataKey="date"
                            tickFormatter={formatDate}
                            tick={{ fill: 'var(--text-secondary)', fontSize: 10 }}
                            axisLine={false}
                            tickLine={false}
                            minTickGap={30}
                        />
                        <YAxis
                            hide={true}
                            domain={yDomain}
                        />
                        <Tooltip
                            contentStyle={{
                                backgroundColor: 'rgba(15, 15, 20, 0.9)',
                                border: '1px solid rgba(255,255,255,0.1)',
                                borderRadius: '8px',
                                fontSize: '12px',
                                color: 'var(--text-primary)'
                            }}
                            formatter={(value: any) => [formatCurrency(Number(value)), 'Precio']}
                            labelFormatter={(label: any) => formatDate(label as string)}
                        />
                        <Area
                            type="monotone"
                            dataKey="price"
                            stroke="var(--cta)"
                            strokeWidth={3}
                            fillOpacity={1}
                            fill="url(#colorPrice)"
                            animationDuration={1500}
                        />
                    </AreaChart>
                </ResponsiveContainer>
            </div>

            <div className={styles.footer}>
                <div className={styles.stat}>
                    <span className={styles.statLabel}>Mínimo 30d</span>
                    <span className={styles.statValue}>{formatCurrency(minPrice)}</span>
                </div>
                <div className={styles.stat}>
                    <span className={styles.statLabel}>Máximo 30d</span>
                    <span className={styles.statValue}>{formatCurrency(maxPrice)}</span>
                </div>
            </div>
        </div>
    );
}
