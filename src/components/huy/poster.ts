import type { Project } from '@/data/content';

/** a designed placeholder poster for a project, drawn on a canvas (used until a real image is set) */
export function makePoster(p: Project, i: number, n: number) {
  const W = 1200;
  const H = 1000;
  const c = document.createElement('canvas');
  c.width = W;
  c.height = H;
  const g = c.getContext('2d')!;
  const [bg, ink, accent] = p.poster;
  g.fillStyle = bg;
  g.fillRect(0, 0, W, H);

  // a different graphic motif per card
  g.save();
  const motif = i % 4;
  g.fillStyle = accent;
  g.strokeStyle = accent;
  if (motif === 0) {
    g.beginPath();
    g.arc(W * 0.72, H * 0.42, 260, 0, Math.PI * 2);
    g.fill();
  } else if (motif === 1) {
    for (let k = 0; k < 7; k++) g.fillRect(80 + k * 150, 260 + (k % 2) * 60, 70, 420 - (k % 3) * 90);
  } else if (motif === 2) {
    g.lineWidth = 6;
    for (let k = 0; k < 14; k++) {
      g.beginPath();
      g.arc(W * 0.5, H * 0.95, 80 + k * 46, Math.PI, Math.PI * 2);
      g.stroke();
    }
  } else {
    g.lineWidth = 3;
    for (let x = 0; x <= W; x += 60) {
      g.beginPath();
      g.moveTo(x, 0);
      g.lineTo(x, H);
      g.stroke();
    }
    g.fillRect(W * 0.55, H * 0.2, 360, 360);
  }
  g.restore();

  // typography
  g.fillStyle = ink;
  g.textBaseline = 'alphabetic';
  g.font = '500 30px "Instrument Sans", Helvetica, Arial, sans-serif';
  g.fillText(p.category.toUpperCase(), 70, 100);
  g.textAlign = 'right';
  g.fillText(`${String(i + 1).padStart(2, '0')} / ${String(n).padStart(2, '0')}`, W - 70, 100);
  g.textAlign = 'left';
  const words = p.name.split(' ');
  let size = 150;
  const fit = () => (g.font = `600 ${size}px "Instrument Sans", Helvetica, Arial, sans-serif`);
  fit();
  while (size > 70 && Math.max(...words.map((w) => g.measureText(w).width)) > W - 130) {
    size -= 6;
    fit();
  }
  words.forEach((w, k) => g.fillText(w, 64, H - 90 - (words.length - 1 - k) * size * 0.93));
  g.font = '400 28px "Instrument Sans", Helvetica, Arial, sans-serif';
  g.globalAlpha = 0.7;
  if (p.launch) g.fillText(p.launch, 70, H - 40);
  g.globalAlpha = 1;
  return c;
}
