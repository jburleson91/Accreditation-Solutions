'use client';

export function BillingButton() {
  async function startCheckout() {
    const response = await fetch('/api/create-checkout-session', { method: 'POST' });
    const payload = (await response.json()) as { url?: string; error?: string };
    if (payload.url) {
      window.location.href = payload.url;
    } else {
      alert(payload.error ?? 'Unable to create checkout session');
    }
  }

  return (
    <button onClick={startCheckout} className="rounded bg-emerald-600 px-4 py-2 text-white">
      Start subscription
    </button>
  );
}
