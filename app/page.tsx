export default function Home() {
  return (
    <main className="min-h-screen p-6">
      <h1 className="text-2xl font-bold">LatinPlay (público)</h1>
      <p className="text-sm opacity-70">
        Cualquiera puede ver esta página sin iniciar sesión.
      </p>

      <a className="underline mt-4 inline-block" href="/v/demo">
        Ver video de ejemplo
      </a>
    </main>
  );
}
