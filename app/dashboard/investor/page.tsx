export default function InvestorDashboard() {
  return (
    <main className="min-h-screen bg-gray-50 flex items-center justify-center px-6 py-16">
      <section className="w-full max-w-2xl rounded-2xl border border-gray-200 bg-white p-8 shadow-sm">
        <p className="text-sm font-semibold uppercase tracking-widest text-handly-600">HANDLY Investor Relations</p>
        <h1 className="mt-3 text-3xl font-bold text-gray-900">Investor reporting is being verified</h1>
        <p className="mt-4 leading-7 text-gray-600">
          This dashboard is not currently publishing projections or financial performance figures.
          The previous version included illustrative growth forecasts and unit-economics estimates that
          were not connected to verified operating data.
        </p>
        <p className="mt-4 leading-7 text-gray-600">
          Verified waitlist totals and operating metrics will be shown here after the data source,
          access controls, and reporting definitions have been confirmed.
        </p>
      </section>
    </main>
  );
}
