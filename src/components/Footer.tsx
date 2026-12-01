import { profile } from "@/data/content";

export default function Footer() {
  return (
    <footer className="px-6 pb-10">
      <div className="glass mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 rounded-3xl px-8 py-6 text-sm text-muted sm:flex-row">
        <p className="flex items-center gap-2">
          <img src="/deer.svg" alt="" className="h-7 w-7" />© 2026 {profile.name}
        </p>
        <p>Made with matcha 🍵, croissants 🥐 & Laufey on repeat 🎻</p>
        <a href="#top" className="hover:text-ink">
          Back to top ↑
        </a>
      </div>
    </footer>
  );
}
