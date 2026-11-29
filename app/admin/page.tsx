export default function AdminPage() {
  return (
    <main className="min-h-screen bg-gray-50 flex items-center justify-center px-6 py-16">
      <section className="w-full max-w-xl rounded-2xl border border-gray-200 bg-white p-8 shadow-sm">
        <p className="text-sm font-semibold uppercase tracking-widest text-handly-600">HANDLY Admin</p>
        <h1 className="mt-3 text-3xl font-bold text-gray-900">Dashboard temporarily secured</h1>
        <p className="mt-4 leading-7 text-gray-600">
          Admin access is temporarily unavailable while secure server-side authentication is configured.
          The previous browser-side password check was not safe and has been removed.
        </p>
        <p className="mt-4 text-sm text-gray-500">
          No password is accepted on this page. Waitlist and user information remain unavailable here until
          an authenticated admin session and server-side data access are in place.
        </p>
      </section>
    </main>
  );
}
