import Particles from "../components/Particals";

const SUPPORTERS = [
  { name: "Shubham", amount: 30, message: "I support you bro. Lots of love!" },
  { name: "Rohan", amount: 20, message: "Keep creating awesome art!" },
  { name: "Ananya", amount: 50, message: "Love your VTT assets, have a chai!" },
  { name: "Alex", amount: 15, message: "Big fan of your work!" },
];

const Username = async ({ params }) => {
  const { username } = await params;
  const decodedUsername = decodeURIComponent(username);

  return (
    <div className="relative w-full min-h-[83.6vh] text-white bg-black overflow-hidden pt-12 pb-16">
      <div className="absolute inset-0 z-0">
        <Particles
          particleColors={["#ffffff", "#a855f7", "#3b82f6"]}
          particleCount={200}
          particleSpread={10}
          speed={0.1}
          particleBaseSize={100}
          glow={0.5}
          twinkle={0.3}
          moveParticlesOnHover
          hoverEffect="parallax"
          sizeRandomness={1}
          shape="circle"
          depthOfField={0}
          connections={false}
          connectionDistance={110}
          particleHoverFactor={1}
          hoverRadius={140}
          drift="none"
          driftSpeed={1}
          alphaParticles={false}
          disableRotation={false}
          cameraDistance={20}
          variation={0}
          opacity={1}
          clickBurst
          intro
          lightMode={false}
        />
      </div>

      {/* Avatar + Creator Info */}
      <div className="relative z-10 flex flex-col items-center justify-center px-4 text-center gap-2 pointer-events-none">
        <div className="w-28 h-28 rounded-full overflow-hidden border-2 border-white/80 shadow-lg bg-slate-900 mb-2">
          <img
            className="w-full h-full object-cover"
            src="/profile.png"
            alt={`${decodedUsername} profile`}
          />
        </div>
        <h1 className="text-2xl font-bold text-white">@{decodedUsername}</h1>
        <p className="text-slate-300 text-sm">
          Creating Animated art for VTT&apos;s
        </p>
        <p className="text-slate-400 text-sm">
          9,719 members &bull; 82 posts &bull; $15,450/release
        </p>
      </div>

      {/* Supporters & Payment Section */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 mt-10 grid grid-cols-1 md:grid-cols-2 gap-10">
        {/* Supporters Leaderboard */}
        <div className="bg-slate-900/90 border border-slate-800 rounded-sm p-4 sm:p-8">
          <h2 className="text-xl font-bold mb-5 text-white">Supporters</h2>
          <ul className="space-y-4 text-sm sm:text-base">
            {SUPPORTERS.map((supporter, idx) => (
              <li key={idx} className="flex items-start gap-3">
                <img
                  src="/avatar.gif"
                  width={34}
                  height={34}
                  alt="Supporter avatar"
                  className="rounded-full shrink-0 mt-0.5 bg-slate-800"
                  />
                <span className="text-slate-300 leading-relaxed">
                  <span className="font-semibold text-white">
                    {supporter.name}
                  </span>{" "}
                  donated{" "}
                  <span className="font-bold text-white">
                    ${supporter.amount}
                  </span>{" "}
                  with a message &ldquo;{supporter.message}&rdquo;
                </span>
              </li>
            ))}
          </ul>
        </div>

        {/* Make a Payment */}
        <div className="bg-slate-900/90 border border-slate-800 rounded-sm p-6 sm:p-8">
          <h2 className="text-xl font-bold mb-5 text-white">Make a Payment</h2>
          <form className="flex flex-col gap-3">
            <input
              type="text"
              name="name"
              placeholder="Enter Name"
              className="w-full p-3 rounded-lg bg-slate-800 border border-slate-700 text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-purple-500"
              />
            <input
              type="text"
              name="message"
              placeholder="Enter Message"
              className="w-full p-3 rounded-lg bg-slate-800 border border-slate-700 text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-purple-500"
              />
            <input
              type="number"
              name="amount"
              min="1"
              placeholder="Enter Amount ($)"
              className="w-full p-3 rounded-lg bg-slate-800 border border-slate-700 text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-purple-500"
              />

            <button
              type="submit"
              className="w-full text-white bg-gradient-to-br from-purple-600 to-blue-500 hover:bg-gradient-to-bl focus:ring-4 focus:outline-none focus:ring-blue-800 font-medium rounded-lg text-sm px-5 py-3 text-center transition cursor-pointer"
              >
              Pay
            </button>

            <div className="flex flex-wrap gap-2 mt-2">
              <button
                type="button"
                className="bg-slate-800 hover:bg-slate-700 border border-slate-700 text-slate-200 px-4 py-2 rounded-lg text-sm font-medium transition cursor-pointer"
                >
                Pay $10
              </button>
              <button
                type="button"
                className="bg-slate-800 hover:bg-slate-700 border border-slate-700 text-slate-200 px-4 py-2 rounded-lg text-sm font-medium transition cursor-pointer"
                >
                Pay $20
              </button>
              <button
                type="button"
                className="bg-slate-800 hover:bg-slate-700 border border-slate-700 text-slate-200 px-4 py-2 rounded-lg text-sm font-medium transition cursor-pointer"
                >
                Pay $30
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default Username;
