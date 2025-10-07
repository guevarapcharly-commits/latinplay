import Link from "next/link";

export default function Home() {
  return (
    <main className="min-h-screen p-6">
      <h1 className="text-2xl font-bold">LatinPlay (público)</h1>
      <p className="text-sm opacity-70">
        Cualquiera puede ver esta página sin iniciar sesión.
      </p>

      <Link href="/v/demo" className="underline mt-4 inline-block">
        Ver video de ejemplo
      </Link>
    </main>
  );
}
