import { supabase } from './supabase';
import type { Metrics } from './types/database';

/**
 * Read the most recently recorded metrics row.
 * This function intentionally does not invent or estimate missing figures.
 */
export async function getLatestMetrics(): Promise<Metrics | null> {
  if (!supabase) return null;

  try {
    const { data, error } = await supabase
      .from('latest_metrics')
      .select('*')
      .maybeSingle();

    if (error) throw error;
    return data as Metrics | null;
  } catch (error) {
    console.error('Error getting latest metrics:', error);
    return null;
  }
}

/**
 * Read metrics for a specific date.
 */
export async function getMetricsForDate(date: string): Promise<Metrics | null> {
  if (!supabase) return null;

  try {
    const { data, error } = await supabase
      .from('metrics')
      .select('*')
      .eq('metric_date', date)
      .maybeSingle();

    if (error) throw error;
    return data as Metrics | null;
  } catch (error) {
    console.error('Error getting metrics for date:', error);
    return null;
  }
}

/**
 * Automatic metric generation is disabled until the platform has verified
 * source tables for jobs, downloads, revenue and geographic coverage.
 *
 * Previous logic estimated jobs completed, active jobs, revenue and downloads
 * from unrelated user fields and hard-coded minimums. Returning null prevents
 * those estimates from being written to the production metrics table.
 */
export async function updateTodayMetrics(): Promise<Metrics | null> {
  return null;
}

/**
 * Return only metrics explicitly recorded in the metrics table.
 * Do not silently generate estimated figures when no record exists.
 */
export async function getDashboardMetrics(): Promise<Partial<Metrics> | null> {
  return getLatestMetrics();
}

/**
 * Legacy waitlist stats helper. When no manually recorded metrics exist,
 * counts are taken directly from the waitlist table.
 */
export async function getWaitlistStatsWithMetrics() {
  if (!supabase) return { total: 0, customers: 0, workers: 0, businesses: 0 };

  try {
    const metrics = await getDashboardMetrics();

    if (metrics) {
      return {
        total: metrics.total_users ?? 0,
        customers: metrics.total_customers ?? 0,
        workers: metrics.total_workers ?? 0,
        businesses: metrics.total_businesses ?? 0,
      };
    }

    const { count: total, error: totalError } = await supabase
      .from('waitlist')
      .select('*', { count: 'exact', head: true });
    if (totalError) throw totalError;

    const { count: customers, error: customersError } = await supabase
      .from('waitlist')
      .select('*', { count: 'exact', head: true })
      .eq('type', 'customer');
    if (customersError) throw customersError;

    const { count: workers, error: workersError } = await supabase
      .from('waitlist')
      .select('*', { count: 'exact', head: true })
      .eq('type', 'worker');
    if (workersError) throw workersError;

    const { count: businesses, error: businessesError } = await supabase
      .from('waitlist')
      .select('*', { count: 'exact', head: true })
      .eq('type', 'business');
    if (businessesError) throw businessesError;

    return {
      total: total ?? 0,
      customers: customers ?? 0,
      workers: workers ?? 0,
      businesses: businesses ?? 0,
    };
  } catch (error) {
    console.error('Error getting waitlist stats:', error);
    return { total: 0, customers: 0, workers: 0, businesses: 0 };
  }
}
