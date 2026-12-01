import { profile } from "@/data/content";

export default function Footer() {
  return (
    <footer className="relative mx-auto flex max-w-5xl flex-col items-center justify-between gap-3 border-t border-white/10 px-6 py-8 text-xs text-white/50 sm:flex-row">
      <p>© 2026 {profile.name}</p>
      <p className="italic">{profile.motto}</p>
      <a href="#top" className="hover:text-white">
        Back to top ↑
      </a>
    </footer>
  );
}
