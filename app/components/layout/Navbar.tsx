export default function Navbar() {
  return (
    <nav className="mx-auto flex max-w-7xl items-center justify-between px-8 py-6">
      <h1 className="text-2xl font-bold tracking-tight">
        Forge<span className="text-cyan-400">OS</span>
      </h1>

      <div className="hidden md:flex gap-8">
        <a href="#features" className="hover:text-cyan-400 transition">
          Features
        </a>

        <a href="#pricing" className="hover:text-cyan-400 transition">
          Pricing
        </a>

        <a href="#about" className="hover:text-cyan-400 transition">
          About
        </a>
      </div>

      <button className="rounded-lg bg-cyan-500 px-5 py-2 font-semibold hover:bg-cyan-400 transition">
        Get Started
      </button>
    </nav>
  );
}