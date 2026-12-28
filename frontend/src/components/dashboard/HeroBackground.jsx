import { motion } from 'framer-motion';

const PARTICLES = [
  { left: '8%', top: '76%', size: 4, duration: 13, delay: 0, driftX: 18 },
  { left: '16%', top: '62%', size: 3, duration: 16, delay: 1.4, driftX: -14 },
  { left: '25%', top: '84%', size: 5, duration: 14, delay: 2.2, driftX: 12 },
  { left: '34%', top: '58%', size: 3, duration: 18, delay: 0.6, driftX: -16 },
  { left: '48%', top: '72%', size: 4, duration: 15, delay: 3.1, driftX: 14 },
  { left: '61%', top: '82%', size: 3, duration: 17, delay: 1.9, driftX: -12 },
  { left: '72%', top: '64%', size: 5, duration: 13.5, delay: 0.8, driftX: 16 },
  { left: '83%', top: '78%', size: 3, duration: 16.5, delay: 2.7, driftX: -18 },
  { left: '91%', top: '60%', size: 4, duration: 14.5, delay: 1.1, driftX: -10 },
];

export function HeroBackground() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 overflow-hidden select-none z-0"
    >
      {/* Subtle architectural perspective grid with soft radial fade */}
      <div
        className="absolute inset-0 opacity-[0.42] dark:opacity-[0.28]"
        style={{
          backgroundImage:
            'linear-gradient(to right, var(--border-default) 1px, transparent 1px), linear-gradient(to bottom, var(--border-default) 1px, transparent 1px)',
          backgroundSize: '56px 56px',
          maskImage: 'radial-gradient(ellipse 78% 68% at 50% 24%, #000 18%, transparent 78%)',
          WebkitMaskImage: 'radial-gradient(ellipse 78% 68% at 50% 24%, #000 18%, transparent 78%)',
        }}
      />

      {/* Drifting Champagne Gold ambient orb */}
      <motion.div
        className="absolute -top-28 left-[12%] w-[460px] h-[460px] sm:w-[620px] sm:h-[620px] rounded-full blur-3xl opacity-[0.16] dark:opacity-[0.14]"
        style={{
          background: 'radial-gradient(circle, var(--brand-primary) 0%, transparent 68%)',
        }}
        animate={{
          x: [0, 48, -22, 0],
          y: [0, 32, -16, 0],
          scale: [1, 1.09, 0.96, 1],
        }}
        transition={{
          duration: 18,
          repeat: Infinity,
          ease: 'easeInOut',
        }}
      />

      {/* Drifting Sage Emerald ambient orb */}
      <motion.div
        className="absolute top-12 right-[6%] w-[420px] h-[420px] sm:w-[580px] sm:h-[580px] rounded-full blur-3xl opacity-[0.16] dark:opacity-[0.14]"
        style={{
          background: 'radial-gradient(circle, var(--brand-secondary) 0%, transparent 68%)',
        }}
        animate={{
          x: [0, -44, 24, 0],
          y: [0, 40, -18, 0],
          scale: [1, 0.94, 1.08, 1],
        }}
        transition={{
          duration: 21,
          repeat: Infinity,
          ease: 'easeInOut',
        }}
      />

      {/* Center lower warm emerald glow supporting the preview frame */}
      <motion.div
        className="absolute top-[42%] left-1/2 -translate-x-1/2 w-[520px] h-[360px] sm:w-[860px] sm:h-[460px] rounded-full blur-3xl opacity-[0.10] dark:opacity-[0.12]"
        style={{
          background:
            'radial-gradient(ellipse at center, var(--brand-primary) 0%, var(--brand-secondary) 48%, transparent 72%)',
        }}
        animate={{
          scale: [1, 1.06, 0.98, 1],
          opacity: [0.09, 0.14, 0.09],
        }}
        transition={{
          duration: 14,
          repeat: Infinity,
          ease: 'easeInOut',
        }}
      />

      {/* Soft diagonal light sweep beam */}
      <motion.div
        className="absolute -top-1/2 left-0 w-[34%] h-[220%] -rotate-12 opacity-[0.07] dark:opacity-[0.055]"
        style={{
          background:
            'linear-gradient(90deg, transparent 0%, var(--brand-primary) 50%, transparent 100%)',
        }}
        animate={{
          x: ['-120%', '420%'],
        }}
        transition={{
          duration: 14,
          repeat: Infinity,
          repeatDelay: 4,
          ease: 'easeInOut',
        }}
      />

      {/* Gently drifting minimal ambient particles */}
      {PARTICLES.map((p, idx) => (
        <motion.span
          key={idx}
          className="absolute rounded-full"
          style={{
            left: p.left,
            top: p.top,
            width: p.size,
            height: p.size,
            backgroundColor: idx % 2 === 0 ? 'var(--brand-primary)' : 'var(--brand-secondary)',
          }}
          animate={{
            y: [0, -110, -210],
            x: [0, p.driftX, p.driftX * -0.5],
            opacity: [0, 0.5, 0],
            scale: [0.8, 1.15, 0.7],
          }}
          transition={{
            duration: p.duration,
            delay: p.delay,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
        />
      ))}

      {/* Smooth bottom blend into the next section */}
      <div
        className="absolute inset-x-0 bottom-0 h-32"
        style={{
          background: 'linear-gradient(to top, var(--bg-canvas) 0%, transparent 100%)',
        }}
      />
    </div>
  );
}
