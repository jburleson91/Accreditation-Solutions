import Link from 'next/link';

export default function Home() {
  return (
    <main className="mx-auto flex min-h-screen max-w-4xl flex-col items-center justify-center gap-4 p-6 text-center">
      <h1 className="text-3xl font-bold">Accreditation Solutions MVP</h1>
      <p>Accelerate policy compliance against CALEA standards.</p>
      <div className="flex gap-4">
        <Link href="/signup" className="rounded bg-blue-600 px-4 py-2 text-white">
          Agency signup
        </Link>
        <Link href="/login" className="rounded border px-4 py-2">
          Login
        </Link>
      </div>
    </main>
  );
}
