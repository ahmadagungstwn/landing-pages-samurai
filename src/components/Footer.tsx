export default function Footer() {
  return (
    <footer className="relative z-40 px-8 py-10 max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center text-[10px] tracking-[0.4em] text-slate-500 uppercase font-bold border-t border-white/5">
      <div>© 2024 Yokai Reborn Studio</div>
      <div className="flex gap-8 mt-4 md:mt-0">
        <a className="hover:text-primary transition-colors" href="#">
          Twitter
        </a>
        <a className="hover:text-primary transition-colors" href="#">
          Discord
        </a>
        <a className="hover:text-primary transition-colors" href="#">
          Medium
        </a>
      </div>
    </footer>
  );
}
