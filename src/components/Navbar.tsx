export default function Navbar() {
  return (
    <nav className="relative z-50 flex items-center justify-between px-8 py-6 max-w-7xl mx-auto">
      <div className="text-3xl font-japanese tracking-tighter hover:text-primary transition-colors cursor-pointer">
        妖怪
      </div>

      <div className="hidden md:flex items-center space-x-12 text-xs font-bold tracking-[0.2em] text-slate-400">
        <a className="hover:text-primary transition-colors" href="#">
          ABOUT
        </a>
        <a className="hover:text-primary transition-colors" href="#">
          ROADMAP
        </a>
        <a className="hover:text-primary transition-colors" href="#">
          FAQ
        </a>
        <a className="hover:text-primary transition-colors" href="#">
          TEAM
        </a>
      </div>

      <div className="text-xs font-bold tracking-[0.1em]">
        <a
          className="text-primary hover:opacity-80 transition-opacity flex items-center gap-2"
          href="#"
        >
          ( VIEW ON OPENSEA )
        </a>
      </div>
    </nav>
  );
}
