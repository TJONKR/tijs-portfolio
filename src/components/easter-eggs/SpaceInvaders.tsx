'use client';

import { useEffect, useRef, useState } from 'react';

export default function SpaceInvaders() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [won, setWon] = useState(false);
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas || won) return;
    const ctx = canvas.getContext('2d')!;
    canvas.width = 400;
    canvas.height = 500;

    let playerX = 180;
    const bullets: { x: number; y: number }[] = [];
    const invaders: { x: number; y: number; alive: boolean }[] = [];
    let invaderDir = 1;
    let score = 0;

    // Create invaders
    for (let row = 0; row < 3; row++) {
      for (let col = 0; col < 8; col++) {
        invaders.push({ x: 30 + col * 42, y: 30 + row * 35, alive: true });
      }
    }

    const keys: Record<string, boolean> = {};
    const onKey = (e: KeyboardEvent) => { keys[e.key] = e.type === 'keydown'; };
    window.addEventListener('keydown', onKey);
    window.addEventListener('keyup', onKey);

    let frame: number;
    let tick = 0;

    const loop = () => {
      tick++;
      ctx.fillStyle = '#0a0a0a';
      ctx.fillRect(0, 0, 400, 500);

      // Player
      if (keys['ArrowLeft']) playerX = Math.max(10, playerX - 4);
      if (keys['ArrowRight']) playerX = Math.min(370, playerX + 4);
      if (keys[' '] && tick % 10 === 0) bullets.push({ x: playerX + 10, y: 460 });

      ctx.fillStyle = '#4ade80';
      ctx.fillRect(playerX, 465, 20, 10);

      // Bullets
      for (let i = bullets.length - 1; i >= 0; i--) {
        bullets[i].y -= 5;
        ctx.fillStyle = '#fbbf24';
        ctx.fillRect(bullets[i].x, bullets[i].y, 3, 8);
        if (bullets[i].y < 0) bullets.splice(i, 1);
      }

      // Invaders
      let edgeHit = false;
      for (const inv of invaders) {
        if (!inv.alive) continue;
        inv.x += invaderDir * 0.5;
        if (inv.x > 370 || inv.x < 10) edgeHit = true;
      }
      if (edgeHit) {
        invaderDir *= -1;
        for (const inv of invaders) inv.y += 15;
      }

      for (const inv of invaders) {
        if (!inv.alive) continue;
        ctx.fillStyle = '#ef4444';
        ctx.fillRect(inv.x, inv.y, 25, 18);

        // Collision
        for (let b = bullets.length - 1; b >= 0; b--) {
          if (
            bullets[b].x > inv.x && bullets[b].x < inv.x + 25 &&
            bullets[b].y > inv.y && bullets[b].y < inv.y + 18
          ) {
            inv.alive = false;
            bullets.splice(b, 1);
            score++;
            break;
          }
        }
      }

      // Score
      ctx.fillStyle = 'white';
      ctx.font = '14px monospace';
      ctx.fillText(`Score: ${score}`, 10, 495);

      // Win check
      if (invaders.every(i => !i.alive)) {
        setWon(true);
        return;
      }

      frame = requestAnimationFrame(loop);
    };

    frame = requestAnimationFrame(loop);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener('keydown', onKey);
      window.removeEventListener('keyup', onKey);
    };
  }, [won]);

  if (!visible) return null;

  return (
    <div className="absolute inset-0 z-50 bg-black/90 flex items-center justify-center animate-fade-in">
      <div className="text-center">
        {won ? (
          <div className="text-white">
            <p className="text-2xl font-bold mb-4">🎉 You found the secret.</p>
            <p className="text-lg mb-6">Let&apos;s build something together.</p>
            <a
              href="https://cal.com/tijs"
              target="_blank"
              rel="noopener noreferrer"
              className="bg-white text-black font-bold px-6 py-3 rounded-full hover:bg-gray-200 transition-colors"
            >
              Book a call →
            </a>
            <button onClick={() => setVisible(false)} className="block mx-auto mt-4 text-white/50 text-sm">
              Close
            </button>
          </div>
        ) : (
          <>
            <p className="text-white/50 text-xs mb-2">Arrow keys + Space to shoot</p>
            <canvas ref={canvasRef} className="border border-white/20 rounded-lg" />
            <button onClick={() => setVisible(false)} className="mt-4 text-white/40 text-xs hover:text-white/60">
              Close
            </button>
          </>
        )}
      </div>
    </div>
  );
}
