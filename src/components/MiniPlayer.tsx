"use client";

import { useState } from "react";
import { music } from "@/data/content";

function spotifyEmbed(url: string) {
  const m = url.match(/open\.spotify\.com\/(playlist|album|track)\/([A-Za-z0-9]+)/);
  return m ? `https://open.spotify.com/embed/${m[1]}/${m[2]}?utm_source=generator&theme=0` : null;
}

function Equalizer({ playing }: { playing: boolean }) {
  return (
    <span className="flex h-3.5 items-end gap-[3px]" aria-hidden>
      {[0, 1, 2, 3].map((i) => (
        <span
          key={i}
          className={`eq-bar w-[3px] rounded-full bg-accent ${playing ? "" : "[animation-play-state:paused]"}`}
          style={{ animationDelay: `${i * 0.15}s` }}
        />
      ))}
    </span>
  );
}

/** Floating "now playing" widget — Evelyn's favourite songs, always in the corner. */
export default function MiniPlayer() {
  const [open, setOpen] = useState(false);
  const [current, setCurrent] = useState(0);
  const [playing, setPlaying] = useState(true);
  const track = music.onRepeat[current];
  const embed = music.spotifyPlaylist ? spotifyEmbed(music.spotifyPlaylist) : null;

  return (
    <aside className="fixed bottom-5 left-5 z-40 sm:w-[320px]">
      {open && (
        <div className="glass mb-3 w-[min(320px,calc(100vw-2.5rem))] rounded-3xl p-3">
          <p className="px-2 pt-1 pb-2 text-xs uppercase tracking-[0.2em] text-muted">🎧 On repeat</p>
          {embed ? (
            <iframe
              title="My Spotify playlist"
              src={embed}
              className="h-[352px] w-full rounded-2xl"
              allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture"
              loading="lazy"
            />
          ) : (
            <ol>
              {music.onRepeat.map((t, i) => (
                <li key={t.song}>
                  <button
                    onClick={() => {
                      setCurrent(i);
                      setPlaying(true);
                    }}
                    className={`flex w-full items-center justify-between gap-3 rounded-xl px-3 py-2 text-left text-sm transition hover:bg-white/60 ${
                      i === current ? "bg-white/70" : ""
                    }`}
                  >
                    <span className="flex items-center gap-2">
                      <span className="w-4 text-muted">{i === current ? "♪" : i + 1}</span>
                      <span className="font-medium">{t.song}</span>
                    </span>
                    <span className="truncate text-muted">{t.artist}</span>
                  </button>
                </li>
              ))}
            </ol>
          )}
        </div>
      )}

      <div className="glass flex w-fit items-center gap-3 rounded-full p-1.5 sm:w-full sm:py-2 sm:pr-4 sm:pl-2">
        <button
          onClick={() => (window.matchMedia("(min-width: 640px)").matches ? setPlaying((p) => !p) : setOpen((o) => !o))}
          aria-label={playing ? "Pause" : "Play"}
          data-cursor={playing ? "pause" : "play"}
          className={`vinyl relative h-11 w-11 shrink-0 rounded-full ${playing ? "" : "[animation-play-state:paused]"}`}
        >
          <span className="absolute inset-[32%] rounded-full bg-gradient-to-br from-blush to-lilac" />
          <span className="absolute inset-[45%] rounded-full bg-bg" />
        </button>
        <button onClick={() => setOpen((o) => !o)} aria-expanded={open} className="hidden min-w-0 flex-1 text-left sm:block" data-cursor="songs">
          <span className="flex items-center gap-2 text-[11px] uppercase tracking-widest text-muted">
            <Equalizer playing={playing} /> {playing ? "now playing" : "paused"}
          </span>
          <span className="block truncate text-sm font-medium">
            {track.song} <span className="font-serif italic text-muted">· {track.artist}</span>
          </span>
        </button>
        <button
          onClick={() => {
            setCurrent((c) => (c + 1) % music.onRepeat.length);
            setPlaying(true);
          }}
          aria-label="Next song"
          className="hidden rounded-full px-1 text-lg text-ink/70 hover:text-accent sm:block"
        >
          ⏭
        </button>
      </div>
    </aside>
  );
}
