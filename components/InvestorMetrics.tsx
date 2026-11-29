'use client';

import { TrendingUp, Users, Briefcase, Download, Zap, CheckCircle, Globe, DollarSign } from 'lucide-react';

interface Metric {
  icon: React.ReactNode;
  label: string;
  value: string;
  change?: string;
  changeColor?: string;
  trend?: 'up' | 'down';
}

interface InvestorMetricsProps {
  metrics?: Metric[];
}

export default function InvestorMetrics({ metrics = [] }: InvestorMetricsProps) {
  return (
    <section className="bg-white py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-gray-900">Platform Traction</h2>
          <p className="text-gray-600 mt-2">Verified operating metrics only</p>
        </div>

        {metrics.length === 0 ? (
          <p className="mx-auto max-w-2xl text-center text-gray-500">
            Verified platform metrics have not yet been connected to this section.
          </p>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {metrics.map((metric, index) => (
              <div key={index} className="bg-gradient-to-br from-white to-gray-50 p-6 rounded-lg border border-gray-200">
                <div className="flex items-center justify-between mb-4">
                  <div className="p-3 bg-handly-100 rounded-lg text-handly-600">{metric.icon}</div>
                  {metric.trend === 'up' && <TrendingUp size={20} className="text-green-600" />}
                </div>
                <p className="text-gray-600 text-sm mb-1">{metric.label}</p>
                <p className="text-3xl font-bold text-gray-900 mb-2">{metric.value}</p>
                {metric.change && <p className={`text-sm font-semibold ${metric.changeColor || 'text-gray-500'}`}>{metric.change}</p>}
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
