export default function SpaceLandingPage() {
  return (
    <div className="min-h-screen bg-black text-white font-sans overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-purple-900/30 to-black"></div>

      <header className="relative z-10 flex items-center justify-between px-8 py-6 border-b border-white/10">
        <h1 className="text-2xl font-bold tracking-wide">NovaSpace</h1>
        <nav className="flex gap-6 text-sm text-gray-300">
          <a href="#features" className="hover:text-white transition">Features</a>
          <a href="#missions" className="hover:text-white transition">Missions</a>
          <a href="#contact" className="hover:text-white transition">Contact</a>
        </nav>
      </header>

      <main className="relative z-10 px-8 py-20 max-w-6xl mx-auto">
        <div className="grid md:grid-cols-2 gap-16 items-center">
          <div>
            <p className="uppercase text-purple-400 tracking-[0.3em] text-sm mb-4">
              Explore Beyond
            </p>

            <h2 className="text-5xl md:text-7xl font-extrabold leading-tight mb-6">
              The Future of Space Travel
            </h2>

            <p className="text-gray-300 text-lg mb-8 max-w-xl">
              Join the next generation of explorers with immersive journeys,
              advanced spacecraft, and missions designed for the future.
            </p>

            <div className="flex gap-4">
              <button className="bg-purple-600 hover:bg-purple-500 transition px-6 py-3 rounded-2xl font-semibold shadow-lg shadow-purple-600/30">
                Get Started
              </button>

              <button className="border border-white/20 hover:border-white/50 transition px-6 py-3 rounded-2xl font-semibold">
                Learn More
              </button>
            </div>
          </div>

          <div className="relative flex justify-center">
            <div className="absolute w-72 h-72 bg-purple-600/30 blur-3xl rounded-full"></div>

            <img
              src="https://images.unsplash.com/photo-1446776811953-b23d57bd21aa?q=80&w=1200&auto=format&fit=crop"
              alt="Space"
              className="relative z-10 rounded-3xl shadow-2xl border border-white/10 max-h-[500px] object-cover"
            />
          </div>
        </div>

        <section id="features" className="mt-32 grid md:grid-cols-3 gap-8">
          {[
            {
              title: 'Fast Travel',
              desc: 'Advanced engines designed for faster interplanetary missions.',
            },
            {
              title: 'AI Navigation',
              desc: 'Smart onboard systems that guide every journey safely.',
            },
            {
              title: 'Luxury Cabins',
              desc: 'Comfortable living spaces built for long-distance travel.',
            },
          ].map((feature) => (
            <div
              key={feature.title}
              className="bg-white/5 border border-white/10 rounded-3xl p-8 backdrop-blur-sm hover:bg-white/10 transition"
            >
              <h3 className="text-2xl font-bold mb-4">{feature.title}</h3>
              <p className="text-gray-300 leading-relaxed">{feature.desc}</p>
            </div>
          ))}
        </section>

        <section
          id="missions"
          className="mt-32 bg-gradient-to-r from-purple-800/30 to-blue-800/30 border border-white/10 rounded-3xl p-10"
        >
          <h3 className="text-4xl font-bold mb-6">Upcoming Missions</h3>

          <div className="grid md:grid-cols-2 gap-8 text-gray-200">
            <div className="bg-black/30 rounded-2xl p-6 border border-white/10">
              <h4 className="text-2xl font-semibold mb-2">Mars Discovery</h4>
              <p>
                A six-month mission focused on research, exploration, and
                sustainable living experiments.
              </p>
            </div>

            <div className="bg-black/30 rounded-2xl p-6 border border-white/10">
              <h4 className="text-2xl font-semibold mb-2">Moon Resort</h4>
              <p>
                Experience the first luxury destination beyond Earth with
                panoramic lunar views.
              </p>
            </div>
          </div>
        </section>
      </main>

      <footer
        id="contact"
        className="relative z-10 border-t border-white/10 mt-20 px-8 py-8 text-center text-gray-400"
      >
        <p>© 2026 NovaSpace. Built for the future.</p>
      </footer>
    </div>
  );
}
