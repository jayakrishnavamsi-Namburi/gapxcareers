import './App.css'
function App() {
  return (
    <div className="min-h-screen bg-white text-gray-800">

      {/* ================= NAVBAR ================= */}
      <nav className="fixed top-0 left-0 w-full bg-white/80 backdrop-blur-md border-b border-gray-100 z-50">
        <div className="max-w-7xl mx-auto flex justify-between items-center px-6 md:px-10 py-4">
          
          {/* Logo */}
          <div className="flex items-center gap-2">
            <span className="text-2xl font-extrabold text-blue-600">
              GAPX
            </span>
            <span className="text-gray-500 text-sm hidden md:block">
              careers
            </span>
          </div>

          {/* CTA */}
          <a
            href="https://chat.whatsapp.com/JPlf2ujqHc98eWHA4xLTGE"
            target="_blank"
            rel="noopener noreferrer"
            className="bg-emerald-500 hover:bg-emerald-600 text-white px-5 py-2 rounded-full font-medium transition duration-300"
          >
            Join Community
          </a>
        </div>
      </nav>

      {/* ================= HERO ================= */}
      <section className="pt-40 pb-28 px-6 text-center bg-gradient-to-b from-blue-50 to-white">
        <div className="max-w-4xl mx-auto">

          <h1 className="text-5xl md:text-6xl font-extrabold leading-tight text-gray-900">
            Bridging the Gap Between <br />
            <span className="text-blue-600">
              Students & Careers
            </span>
          </h1>

          <p className="mt-8 text-lg md:text-xl text-gray-600">
            Verified internships. Real placement drives. Freshers hiring updates.
            Everything you need to move from campus to career — faster and smarter.
          </p>

          <div className="mt-10 flex flex-col md:flex-row justify-center gap-6">
            <a
              href="https://chat.whatsapp.com/JPlf2ujqHc98eWHA4xLTGE"
              target="_blank"
              rel="noopener noreferrer"
              className="bg-blue-600 hover:bg-blue-700 text-white px-10 py-4 rounded-xl text-lg font-semibold shadow-lg transition duration-300"
            >
              🚀 Join WhatsApp Community
            </a>

            <button className="border border-gray-300 px-10 py-4 rounded-xl text-lg font-medium text-gray-600 cursor-not-allowed">
              Platform Launching Soon
            </button>
          </div>

        </div>
      </section>

      {/* ================= FEATURES ================= */}
      <section className="py-28 px-6 bg-white">
        <div className="max-w-6xl mx-auto text-center">

          <h2 className="text-4xl font-bold text-gray-900">
            Built for Ambitious Students
          </h2>

          <p className="mt-6 text-gray-600 text-lg">
            We simplify opportunities and deliver verified updates directly to you.
          </p>

          <div className="mt-16 grid md:grid-cols-3 gap-10">

            <div className="p-10 rounded-2xl bg-gray-50 hover:shadow-xl transition duration-300 border border-gray-100">
              <div className="text-4xl">📢</div>
              <h3 className="mt-6 text-xl font-semibold">Internship Alerts</h3>
              <p className="mt-4 text-gray-600">
                Daily verified internship opportunities from top companies.
              </p>
            </div>

            <div className="p-10 rounded-2xl bg-gray-50 hover:shadow-xl transition duration-300 border border-gray-100">
              <div className="text-4xl">🏢</div>
              <h3 className="mt-6 text-xl font-semibold">Placement Drives</h3>
              <p className="mt-4 text-gray-600">
                On-campus & off-campus hiring updates for 2026 & 2027 passouts.
              </p>
            </div>

            <div className="p-10 rounded-2xl bg-gray-50 hover:shadow-xl transition duration-300 border border-gray-100">
              <div className="text-4xl">📈</div>
              <h3 className="mt-6 text-xl font-semibold">Career Resources</h3>
              <p className="mt-4 text-gray-600">
                Resume tips, interview preparation, and company-wise hiring guidance.
              </p>
            </div>

          </div>

        </div>
      </section>

      {/* ================= FOUNDER SECTION ================= */}
      <section className="py-24 px-6 bg-blue-50 text-center">
        <div className="max-w-3xl mx-auto">

          <h2 className="text-3xl font-bold text-gray-900">
            Built with Vision 🚀
          </h2>

          <p className="mt-6 text-gray-700 text-lg">
            GapxCareers was founded to eliminate confusion around internships and placements.
            Our mission is to ensure every student gets access to real and verified opportunities.
          </p>

          <div className="mt-10">
            <p className="text-xl font-semibold text-blue-600">
              Jaya Krishna Vamsi
            </p>
            <p className="text-gray-600">
              Founder, GapxCareers
            </p>
          </div>

        </div>
      </section>

      {/* ================= FINAL CTA ================= */}
      <section className="py-24 px-6 bg-blue-600 text-white text-center">
        <h2 className="text-4xl font-bold">
          🚀 Join the Early Access Community
        </h2>

        <p className="mt-6 text-lg max-w-2xl mx-auto opacity-90">
          Be among the first students to receive verified internship and placement updates.
        </p>

        <a
          href="https://chat.whatsapp.com/JPlf2ujqHc98eWHA4xLTGE"
          target="_blank"
          rel="noopener noreferrer"
          className="mt-10 inline-block bg-white text-blue-600 px-10 py-4 rounded-xl text-lg font-semibold hover:bg-gray-100 transition duration-300"
        >
          Join WhatsApp Community →
        </a>
      </section>

      {/* ================= FOOTER ================= */}
      <footer className="bg-gray-900 text-gray-400 py-10 text-center text-sm">
        <div className="max-w-6xl mx-auto px-6">
          <p>© 2026 GapxCareers.com</p>
          <p className="mt-2">
            Founded by Jaya Krishna Vamsi — Built for Students. Powered by Opportunities.
          </p>
        </div>
      </footer>

    </div>
  );
}

export default App;