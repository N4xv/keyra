import { BinaryBackground } from "./components/BinaryBackground";
import { Navbar } from "./components/Navbar";
import heroImage from "./assets/image.png";

function App() {
  return (
    <div className="relative min-h-screen text-zinc-900 selection:bg-emerald-500/20">
      <BinaryBackground />
      <Navbar />

      <main className="relative z-10 mx-auto flex min-h-screen max-w-7xl items-center px-6 pt-24 pb-16">
        <div className="grid w-full grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-16">
          
          <div className="flex flex-col items-start lg:col-span-5">
            <div className="mb-6 flex items-center gap-2.5">
              <span className="text-xs font-medium uppercase tracking-wider text-zinc-500">
                Con tecnología de
              </span>
              <div className="flex items-center gap-1.5">
                <svg
                  className="h-5 w-5 text-blue-600"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth={2.2}
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
                  <path d="M9 12l2 2 4-4" />
                </svg>
                <span className="text-sm font-bold tracking-tight text-zinc-950">
                  Zero-Knowledge
                </span>
              </div>
            </div>

            <h1 className="text-4xl font-bold leading-[1.15] tracking-tight text-zinc-950 sm:text-5xl">
              Tus contraseñas, solo en tus manos. Cifrado local, control total
            </h1>

            <p className="mt-5 max-w-xl text-base leading-relaxed text-zinc-600 sm:text-lg">
              Todo se cifra en tu propio PC y sigue disponible incluso sin
              conexión. Seguridad real sin depender de servidores externos.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <button className="rounded-lg bg-emerald-400 px-7 py-3 text-sm font-semibold text-zinc-950 transition hover:bg-emerald-300 cursor-pointer">
                Empezar ahora
              </button>
              <button className="rounded-lg border border-zinc-300 bg-white px-7 py-3 text-sm font-semibold text-zinc-900 transition hover:border-zinc-400 hover:bg-zinc-50 cursor-pointer">
                Ver cómo funciona
              </button>
            </div>
          </div>

          <div className="relative mx-auto flex w-full max-w-[660px] justify-center lg:col-span-7">
            <img
              src={heroImage}
              alt="Vista previa de Keyra en escritorio y móvil"
              className="h-auto w-full object-contain mix-blend-multiply"
            />
          </div>

        </div>
      </main>
    </div>
  );
}

export default App;