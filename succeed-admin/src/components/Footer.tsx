export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="h-10 bg-[#0f2035] border-t border-white/[0.06] flex items-center justify-between px-6 shrink-0">
      <p className="text-[11px] text-white/20">
        © {year} Succeed Learners. All rights reserved.
      </p>
      <div className="flex items-center gap-4">
        <a href="/privacy" className="text-[11px] text-white/20 hover:text-white/40 transition-colors">Privacy</a>
        <a href="/terms"   className="text-[11px] text-white/20 hover:text-white/40 transition-colors">Terms</a>
        <a href="/support" className="text-[11px] text-white/20 hover:text-white/40 transition-colors">Support</a>
      </div>
    </footer>
  );
}