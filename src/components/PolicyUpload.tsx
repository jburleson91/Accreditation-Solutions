'use client';

import { useState } from 'react';

export function PolicyUpload() {
  const [message, setMessage] = useState('');

  async function handleFileChange(file: File | null) {
    if (!file) return;
    const formData = new FormData();
    formData.append('file', file);

    const response = await fetch('/api/upload-policy', {
      method: 'POST',
      body: formData
    });

    const payload = (await response.json()) as { message?: string; error?: string };
    setMessage(payload.message ?? payload.error ?? 'Upload complete');
  }

  return (
    <div className="rounded-lg bg-white p-4 shadow">
      <h2 className="mb-2 text-lg font-semibold">Upload policy (PDF/DOCX)</h2>
      <input
        type="file"
        accept=".pdf,.docx,application/pdf,application/vnd.openxmlformats-officedocument.wordprocessingml.document"
        onChange={(event) => handleFileChange(event.target.files?.[0] ?? null)}
      />
      {message ? <p className="mt-2 text-sm">{message}</p> : null}
    </div>
  );
}
