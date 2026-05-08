export default function PromoWebsite() {
  return (
    <div className="min-h-screen bg-black text-white font-sans">
      {/* Add your uploaded party image as /public/party-background.jpg */}
      {/* Hero Section */}
      <section
        className="relative flex flex-col items-center justify-center text-center px-6 py-24 bg-cover bg-center"
        style={{
          backgroundImage:
            "linear-gradient(rgba(0,0,0,0.75), rgba(0,0,0,0.85)), url('/party-background.jpg')",
        }}
      >
        <h1 className="text-5xl md:text-7xl font-extrabold tracking-wide text-cyan-400 drop-shadow-lg">
          210PROMO45PARTY
        </h1>
        <p className="mt-6 text-xl md:text-2xl text-gray-300 max-w-2xl">
          San Antonio’s hottest party promotion team bringing unforgettable nightlife, exclusive events, and VIP experiences. Over 12,000 attendees have experienced the energy of 210PROMO45PARTY events and counting.
        </p>

        <div className="mt-8 flex gap-4 flex-wrap justify-center">
          <button className="bg-cyan-500 hover:bg-cyan-600 transition px-6 py-3 rounded-2xl text-lg font-semibold shadow-lg">
            Book An Event
          </button>
          <button className="border border-cyan-500 hover:bg-cyan-500 transition px-6 py-3 rounded-2xl text-lg font-semibold">
            Upcoming Parties
          </button>
        </div>
      </section>

      {/* About Section */}
      <section className="px-6 py-20 max-w-6xl mx-auto grid md:grid-cols-2 gap-12 items-center">
        <div>
          <h2 className="text-4xl font-bold text-cyan-400 mb-6">About Us</h2>
          <p className="text-gray-300 leading-8 text-lg">
            210PROMO45PARTY is the ultimate party promotion brand dedicated to creating
            high-energy nightlife experiences. From club events to VIP celebrations,
            we connect people with the best music, vibes, and unforgettable nights.
          </p>
          <p className="text-gray-400 mt-6 text-lg">
            CEO: <span className="text-white font-bold">JR</span>
          </p>
        </div>

        <div className="bg-gradient-to-r from-cyan-500 to-blue-700 rounded-3xl p-10 shadow-2xl">
          <h3 className="text-3xl font-bold mb-4">Why Party With Us?</h3>
          <div className="mb-6 bg-black/40 rounded-2xl p-4 border border-cyan-400">
            <p className="text-3xl font-extrabold text-cyan-300">12,000+ Party Attendees</p>
            <p className="text-white mt-2">Thousands of guests have joined the biggest nightlife experiences hosted by 210PROMO45PARTY.</p>
          </div>

          <ul className="space-y-4 text-lg text-white">
            <li>🔥 Exclusive VIP Events</li>
            <li>🎧 Top DJs & Live Entertainment</li>
            <li>🍾 Premium Bottle Service</li>
            <li>📸 Social Media Promotion</li>
            <li>🎉 Unmatched Party Atmosphere</li>
          </ul>
        </div>
      </section>

      {/* Events Section */}
      <section className="bg-zinc-900 py-20 px-6">
        <div className="max-w-6xl mx-auto text-center">
          <h2 className="text-4xl font-bold text-cyan-400 mb-12">Featured Events</h2>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                title: 'Halloween Fright Fest 2026',
                desc: 'A spooky costume party experience with haunted attractions and live DJs.',
              },
              {
                title: 'Zombie Glow Bash',
                desc: 'Glow-in-the-dark Halloween vibes with themed drinks and music.',
              },
              {
                title: 'Midnight Masquerade',
                desc: 'A luxury Halloween masquerade party with VIP access and entertainment.',
              },
              {
                title: 'Neon Nights',
                desc: 'An electrifying glow party experience with top DJs.',
              },
              {
                title: 'VIP Saturdays',
                desc: 'Luxury nightlife vibes with bottle service and live music.',
              },
              {
                title: 'Latin Heat Fridays',
                desc: 'Dance all night with reggaeton, Latin beats, and energy.',
              },
            ].map((event, index) => (
              <div
                key={index}
                className="bg-black border border-cyan-500 rounded-3xl p-8 shadow-lg hover:scale-105 transition"
              >
                <h3 className="text-2xl font-bold text-white mb-4">{event.title}</h3>
                <p className="text-gray-400">{event.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Community Reviews Section */}
      <section className="bg-black py-20 px-6">
        <div className="max-w-5xl mx-auto text-center">
          <h2 className="text-4xl font-bold text-cyan-400 mb-6">
            Party Experience Reviews
          </h2>
          <p className="text-gray-300 text-lg mb-10">
            Share your favorite memories, party experiences, and event feedback with the 210PROMO45PARTY community.
          </p>

          <div className="grid md:grid-cols-2 gap-8 mb-12">
            <div className="bg-zinc-900 p-6 rounded-3xl shadow-xl text-left">
              <p className="text-gray-300 italic">
                “Best Halloween party in San Antonio! The DJs and vibes were unreal.”
              </p>
              <p className="mt-4 text-cyan-400 font-bold">— Alex M.</p>
            </div>

            <div className="bg-zinc-900 p-6 rounded-3xl shadow-xl text-left">
              <p className="text-gray-300 italic">
                “VIP Saturdays gave us the best nightlife experience we’ve ever had.”
              </p>
              <p className="mt-4 text-cyan-400 font-bold">— Jasmine R.</p>
            </div>
          </div>

          <form className="bg-zinc-900 p-8 rounded-3xl shadow-2xl space-y-6 max-w-2xl mx-auto">
            <input
              type="text"
              placeholder="Your Name"
              className="w-full p-4 rounded-xl bg-black border border-gray-700 outline-none"
            />
            <textarea
              rows="5"
              placeholder="Share your party experience..."
              className="w-full p-4 rounded-xl bg-black border border-gray-700 outline-none"
            ></textarea>
            <button className="w-full bg-cyan-500 hover:bg-cyan-600 transition py-4 rounded-2xl text-lg font-bold text-black">
              Post Your Review
            </button>
          </form>
        </div>
      </section>

      {/* Contact Section */}
      <section className="py-20 px-6 text-center">
        <h2 className="text-4xl font-bold text-cyan-400 mb-6">Get In Touch</h2>
        <p className="text-gray-300 text-lg max-w-2xl mx-auto">
          Ready to throw the biggest party in the city? Contact 210PROMO45PARTY today
          for bookings, collaborations, and VIP access.
        </p>

        <div className="mt-10 flex justify-center">
          <form className="bg-zinc-900 p-8 rounded-3xl w-full max-w-xl shadow-2xl space-y-6">
            <input
              type="text"
              placeholder="Your Name"
              className="w-full p-4 rounded-xl bg-black border border-gray-700 focus:border-cyan-500 outline-none"
            />
            <input
              type="email"
              placeholder="Your Email"
              className="w-full p-4 rounded-xl bg-black border border-gray-700 focus:border-cyan-500 outline-none"
            />
            <textarea
              rows="5"
              placeholder="Tell us about your event..."
              className="w-full p-4 rounded-xl bg-black border border-gray-700 focus:border-cyan-500 outline-none"
            ></textarea>
            <button className="w-full bg-cyan-500 hover:bg-cyan-600 transition py-4 rounded-2xl text-lg font-bold">
              Send Message
            </button>
          </form>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-zinc-800 py-8 text-center text-gray-500">
        <p>© 2026 210PROMO45PARTY. All rights reserved.</p>
        <div className="mt-4 flex flex-col items-center gap-4">
          <div className="flex gap-4 flex-wrap justify-center">
            <button className="bg-white text-black px-6 py-3 rounded-2xl font-bold hover:scale-105 transition">
              Download on the App Store
            </button>
            <button className="bg-green-500 text-black px-6 py-3 rounded-2xl font-bold hover:scale-105 transition">
              Get it on Google Play
            </button>
          </div>
          <p className="mt-2">CEO: JR</p>
        </div>
      </footer>
    </div>
  );
}
