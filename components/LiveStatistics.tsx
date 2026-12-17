'use client';

import { useEffect, useState } from 'react';
import { getLatestMetrics } from '@/lib/supabase';

interface Statistic {
  label: string;
  value: string;
  icon: string;
  description?: string;
}

interface LiveStatisticsProps {
  statistics?: Statistic[];
}

const METRIC_ITEMS = [
  { label: 'Total Users', key: 'total_users', icon: '👥' },
  { label: 'Active Workers', key: 'active_workers', icon: '💼' },
  { label: 'Businesses Listed', key: 'total_businesses', icon: '🏢' },
  { label: 'Jobs Posted', key: 'jobs_posted', icon: '📋' },
  { label: 'Jobs Completed', key: 'jobs_completed', icon: '✅' },
  { label: 'Countries Covered', key: 'countries_covered', icon: '🌍' },
  { label: 'Cities Covered', key: 'cities_covered', icon: '🏙️' },
  { label: 'Downloads', key: 'total_downloads', icon: '📱' },
] as const;

function formatMetric(value: number | string | null | undefined): string {
  if (value === null || value === undefined || value === '') return '—';
  const numericValue = Number(value);
  if (!Number.isFinite(numericValue)) return '—';
  return new Intl.NumberFormat('en-NG').format(numericValue);
}

export default function LiveStatistics({ statistics }: LiveStatisticsProps) {
  const [liveStatistics, setLiveStatistics] = useState<Statistic[]>(
    statistics ?? METRIC_ITEMS.map((item) => ({
      label: item.label,
      value: '—',
      icon: item.icon,
    }))
  );

  useEffect(() => {
    let cancelled = false;

    async function fetchMetrics() {
      try {
        const metrics = await getLatestMetrics();
        if (cancelled) return;

        if (!metrics) {
          setLiveStatistics(statistics ?? METRIC_ITEMS.map((item) => ({
            label: item.label,
            value: '—',
            icon: item.icon,
          })));
          return;
        }

        setLiveStatistics(METRIC_ITEMS.map((item) => ({
          label: item.label,
          value: formatMetric(metrics[item.key]),
          icon: item.icon,
        })));
      } catch (error) {
        console.error('Failed to fetch metrics:', error);
        if (!cancelled) {
          setLiveStatistics(statistics ?? METRIC_ITEMS.map((item) => ({
            label: item.label,
            value: '—',
            icon: item.icon,
          })));
        }
      }
    }

    fetchMetrics();
    return () => {
      cancelled = true;
    };
  }, [statistics]);

  return (
    <section className="bg-gradient-to-r from-handly-50 to-handly-100 py-16 border-y border-gray-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-8 gap-6">
          {liveStatistics.map((stat) => (
            <div key={stat.label} className="text-center group">
              <div className="text-3xl md:text-4xl mb-2 group-hover:scale-110 transition-transform">{stat.icon}</div>
              <p className="text-2xl md:text-3xl font-bold text-gray-900 mb-1">{stat.value}</p>
              <p className="text-xs md:text-sm text-gray-600">{stat.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
