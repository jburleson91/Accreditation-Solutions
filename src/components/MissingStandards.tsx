'use client';

import { useEffect, useState } from 'react';

type Missing = {
  missing: { standard_id: string; title: string }[];
};

export function MissingStandards() {
  const [items, setItems] = useState<Missing['missing']>([]);

  useEffect(() => {
    fetch('/api/missing-standards')
      .then((response) => response.json())
      .then((payload: Missing) => setItems(payload.missing));
  }, []);

  return (
    <div className="rounded-lg bg-white p-4 shadow">
      <h2 className="mb-2 text-lg font-semibold">Missing standards</h2>
      <ul className="list-disc space-y-1 pl-6 text-sm">
        {items.slice(0, 10).map((item) => (
          <li key={item.standard_id}>
            {item.standard_id} - {item.title}
          </li>
        ))}
      </ul>
    </div>
  );
}
