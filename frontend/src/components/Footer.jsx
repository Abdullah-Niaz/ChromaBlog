export default function Footer() {
  return (
    <footer className="w-full glass border-t border-white/10 mt-20 py-12">
      <div className="max-w-7xl mx-auto px-4 text-center">
        <h2 className="text-2xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-indigo-400 to-purple-400 mb-4">
          ChromaBlog
        </h2>
        <p className="text-slate-400 mb-6 max-w-md mx-auto">
          Delivering the latest insights in Tech, Design, and Lifestyle. Built with modern web mechanics.
        </p>
        <div className="flex justify-center gap-6 text-sm text-slate-500">
          <a href="#" className="hover:text-indigo-400 transition-colors">Twitter</a>
          <a href="#" className="hover:text-indigo-400 transition-colors">GitHub</a>
          <a href="#" className="hover:text-indigo-400 transition-colors">LinkedIn</a>
        </div>
        <p className="mt-8 text-xs text-slate-600">
          &copy; {new Date().getFullYear()} ChromaBlog. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
