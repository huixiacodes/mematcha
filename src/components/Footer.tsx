import { profile } from "@/data/content";

export default function Footer() {
  return (
    <footer className="relative z-10 mx-auto flex max-w-6xl flex-col items-center justify-between gap-3 px-6 pb-8 text-sm text-white/60 sm:flex-row">
      <p className="flex items-center gap-2">
        <img src="/deer.svg" alt="" className="h-6 w-6" />© 2026 {profile.name}
      </p>
      <p className="font-serif text-base italic text-white/70">{profile.motto}</p>
      <a href="#top" className="hover:text-white">
        Back to dusk ↑
      </a>
    </footer>
  );
}
