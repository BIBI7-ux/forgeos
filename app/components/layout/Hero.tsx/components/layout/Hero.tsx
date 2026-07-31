export default function Hero() {
  return (
    <section className="mx-auto flex max-w-7xl flex-col items-center px-6 py-24 text-center sm:px-8 lg:py-32">
      <div className="mb-6 rounded-full border border-cyan-400/30 bg-cyan-400/10 px-4 py-2 text-sm font-medium text-cyan-300">
        The AI Business Operating System
      </div>

      <h1 className="max-w-5xl text-5xl font-bold tracking-tight sm:text-6xl lg:text-7xl">
        Run your entire business
        <span className="block bg-gradient-to-r from-cyan-300 to-blue-500 bg-clip-text text-transparent">
          from one dashboard
        </span>
      </h1>

      <p className="mt-7 max-w-2xl text-lg leading-8 text-slate-300 sm:text-xl">
        Manage projects, clients, finances, content, and daily operations in
        one intelligent workspace built for modern entrepreneurs.
      </p>

      <div className="mt-10 flex w-full flex-col justify-center gap-4 sm:w-auto sm:flex-row">
        <a
          href="#pricing"
          className="rounded-xl bg-cyan-500 px-8 py-4 text-base font-semibold text-slate-950 transition hover:bg-cyan-400"
        >
          Start Free
        </a>

        <a
          href="#features"
          className="rounded-xl border border-slate-700 px-8 py-4 text-base font-semibold text-white transition hover:border-cyan-400 hover:bg-slate-900"
        >
          Explore Features
        </a>
      </div>

      <p className="mt-6 text-sm text-slate-500">
        No credit card required. Cancel anytime.
      </p>
    </section>
  );
}