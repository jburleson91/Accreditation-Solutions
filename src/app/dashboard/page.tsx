'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { BillingButton } from '@/components/BillingButton';
import { MissingStandards } from '@/components/MissingStandards';
import { PolicyUpload } from '@/components/PolicyUpload';
import { ReadinessDashboard } from '@/components/ReadinessDashboard';
import { supabase } from '@/lib/supabase';

export default function DashboardPage() {
  const [ready, setReady] = useState(false);
  const router = useRouter();

  useEffect(() => {
    supabase.auth.getSession().then(({ data }) => {
      if (!data.session) {
        router.push('/login');
      } else {
        setReady(true);
      }
    });
  }, [router]);

  if (!ready) {
    return <main className="p-6">Checking authentication...</main>;
  }

  return (
    <main className="mx-auto min-h-screen max-w-5xl space-y-6 p-6">
      <header className="flex items-center justify-between">
        <h1 className="text-2xl font-bold">Protected Dashboard</h1>
        <BillingButton />
      </header>
      <div className="grid gap-4 md:grid-cols-2">
        <PolicyUpload />
        <ReadinessDashboard />
      </div>
      <MissingStandards />
    </main>
  );
}
