/**
 * Original line-art illustration of Evelyn pushing the screen:
 * long black hair, light-blue top, grey wide-leg sweats, white sneakers.
 * Faces left; the two leg poses alternate to make her walk.
 */
export default function Girl({ className = '' }: { className?: string }) {
  const ink = '#111';
  return (
    <svg viewBox="0 0 300 440" className={className} aria-hidden>
      <g stroke={ink} strokeWidth="3.2" strokeLinecap="round" strokeLinejoin="round">
        {/* back hair (behind body) */}
        <path d="M150 62 C196 52 222 84 220 126 C219 168 214 212 226 262 C206 266 188 254 182 236 C176 214 178 170 168 146 Z" fill={ink} />

        {/* legs — pose A / pose B alternate */}
        <g className="girl-legA">
          <path d="M176 262 C172 300 158 330 140 362 L118 392 L150 400 L170 364 C188 334 200 300 204 270 Z" fill="#c9c9cc" />
          <path d="M196 262 C214 296 232 330 250 360 L262 392 L232 398 L222 370 C206 340 186 306 178 276 Z" fill="#b9b9bd" />
          <path d="M112 392 C110 380 128 378 148 386 L152 404 L108 406 C104 400 106 396 112 392 Z" fill="#fff" />
          <path d="M116 404 L154 404" stroke={ink} />
          <path d="M228 394 C232 382 252 384 266 392 L270 406 L228 408 Z" fill="#fff" />
          <path d="M124 390 l6 -6 M132 391 l6 -6 M140 392 l6 -6" />
        </g>
        <g className="girl-legB">
          <path d="M176 262 C178 300 186 330 196 362 L198 392 L230 396 L226 362 C220 332 206 300 204 270 Z" fill="#c9c9cc" />
          <path d="M196 262 C188 296 170 330 150 358 L132 386 L160 398 L176 366 C192 338 204 306 206 276 Z" fill="#b9b9bd" />
          <path d="M192 394 C192 382 212 382 230 390 L232 406 L190 408 Z" fill="#fff" />
          <path d="M126 386 C126 374 146 376 162 386 L164 402 L122 402 Z" fill="#fff" />
          <path d="M200 393 l6 -6 M208 394 l6 -6 M216 395 l6 -6" />
        </g>

        {/* waistband */}
        <path d="M166 252 C180 258 200 258 214 250 L216 266 C200 274 180 274 166 268 Z" fill="#e2e2e4" />
        {/* torso: light-blue crop top, leaning forward */}
        <path d="M138 140 C160 128 192 132 206 152 C214 180 216 214 214 248 C196 256 178 256 166 250 C158 214 146 178 138 140 Z" fill="#9fd4ff" />
        {/* back arm */}
        <path d="M150 150 C126 156 96 160 66 158 L64 172 C96 176 128 174 158 166 Z" fill="#8cc6f5" />
        {/* front arm */}
        <path d="M160 156 C134 170 104 180 72 184 L72 198 C108 196 140 186 168 172 Z" fill="#9fd4ff" />
        {/* hands on the screen edge */}
        <path d="M66 156 C52 154 44 160 46 168 C48 176 58 176 66 172 Z" fill="#fff" />
        <path d="M72 182 C58 182 50 188 52 196 C54 204 64 202 72 198 Z" fill="#fff" />
        {/* neck + head */}
        <path d="M140 118 L150 138 L134 142 Z" fill="#fff" />
        <path d="M118 78 C118 50 146 40 166 52 C182 62 184 92 172 112 C162 128 140 134 126 124 C116 116 112 104 108 98 C104 94 108 90 112 90 C112 86 116 82 118 78 Z" fill="#fff" />
        {/* fringe + hair over the shoulder */}
        <path d="M114 74 C118 46 156 36 176 58 C186 70 186 90 180 106 C170 92 158 82 150 70 C140 80 128 84 114 82 Z" fill={ink} />
        <path d="M176 64 C196 90 196 130 186 168 C182 150 178 120 168 100 Z" fill={ink} />
        {/* face */}
        <path d="M128 92 l0.5 0" strokeWidth="5" />
        <path d="M121 113 C126 116 130 116 134 113" strokeWidth="2.4" />
        <circle cx="136" cy="102" r="5" fill="#ffb3c4" stroke="none" />
      </g>
    </svg>
  );
}
