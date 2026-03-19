export default function About() {
  return (
    <div className="max-w-3xl mx-auto py-16 animate-fade-in-up">
      <h1 className="text-5xl font-extrabold text-white mb-8">About Us</h1>
      <div className="glass p-8 rounded-3xl text-lg text-slate-300 space-y-6">
        <p>
          Welcome to <strong className="text-indigo-400">ChromaBlog</strong>, your premier destination for deeply technical and visually stunning content.
        </p>
        <p>
          We set out to build a platform that matches the quality of its articles with the quality of its design. By leveraging the power of <span className="text-purple-400">React</span>, <span className="text-cyan-400">Tailwind CSS</span>, and a robust <span className="text-green-400">Django</span> backend, we've created an experience that is both fast and engaging.
        </p>
        <div className="bg-white/5 p-6 rounded-2xl border border-white/10 mt-8">
          <h3 className="text-xl font-bold text-white mb-2">Our Mission</h3>
          <p className="text-sm">
            To empower developers and designers with knowledge while providing an immersive, distraction-free reading environment.
          </p>
        </div>
      </div>
    </div>
  );
}
