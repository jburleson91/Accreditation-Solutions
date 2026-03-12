'use client';

import { useEffect, useState } from 'react';

type Readiness = {
  totalStandards: number;
  mappedStandards: number;
  readinessPercent: number;
};

export function ReadinessDashboard() {
  const [data, setData] = useState<Readiness | null>(null);

  useEffect(() => {
    fetch('/api/readiness')
      .then((response) => response.json())
      .then((payload) => setData(payload as Readiness));
  }, []);

  return (
    <div className="rounded-lg bg-white p-4 shadow">
      <h2 className="mb-2 text-lg font-semibold">Readiness dashboard</h2>
      {data ? (
        <ul className="space-y-1 text-sm">
          <li>Total standards: {data.totalStandards}</li>
          <li>Mapped standards: {data.mappedStandards}</li>
          <li>Readiness: {data.readinessPercent}%</li>
        </ul>
      ) : (
        <p className="text-sm">Loading readiness...</p>
      )}
    </div>
  );
}
