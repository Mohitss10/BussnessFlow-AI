import { motion } from 'framer-motion';
import { Moon, Sun } from 'lucide-react';
import { SPRING_SOFT } from './motion/MotionPrimitives.jsx';

function switchThemeWithWave(event, nextMode, onChange) {
  const prefersReduced =
    typeof window !== 'undefined' &&
    window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;

  const canTransition =
    typeof document !== 'undefined' &&
    typeof document.startViewTransition === 'function' &&
    !prefersReduced;

  const applyDom = () => {
    const root = document.documentElement;
    const isDark = nextMode === 'dark';
    root.classList.toggle('dark', isDark);
    onChange(nextMode);
  };

  if (!canTransition) {
    applyDom();
    return;
  }

  const rect = event.currentTarget?.getBoundingClientRect?.();
  const x = event.clientX || (rect ? rect.left + rect.width / 2 : window.innerWidth / 2);
  const y = event.clientY || (rect ? rect.top + rect.height / 2 : 0);
  const endRadius = Math.hypot(
    Math.max(x, window.innerWidth - x),
    Math.max(y, window.innerHeight - y),
  );

  const transition = document.startViewTransition(() => {
    applyDom();
  });

  transition.ready
    .then(() => {
      document.documentElement.animate(
        {
          clipPath: [
            `circle(0px at ${x}px ${y}px)`,
            `circle(${endRadius}px at ${x}px ${y}px)`,
          ],
        },
        {
          duration: 520,
          easing: 'cubic-bezier(0.22, 1, 0.36, 1)',
          pseudoElement: '::view-transition-new(root)',
        },
      );
    })
    .catch(() => {});
}

export function ThemeToggle({
  theme,
  onChange,
  variant = 'pill',
  layoutGroup = 'bf-theme-toggle',
}) {
  const isDark = theme === 'dark';

  const handleSelect = (event, targetMode) => {
    if (targetMode === theme) {
      const flipped = isDark ? 'light' : 'dark';
      switchThemeWithWave(event, flipped, onChange);
      return;
    }
    switchThemeWithWave(event, targetMode, onChange);
  };

  if (variant === 'segmented') {
    const options = [
      { id: 'light', label: 'Alabaster', icon: Sun, swatch: '#F5F2EC' },
      { id: 'dark', label: 'Emerald', icon: Moon, swatch: '#101A19' },
    ];

    return (
      <div
        role="group"
        aria-label="Color theme switcher"
        className="inline-flex items-center p-1 rounded-full border border-border bg-surface-muted/90 backdrop-blur-sm"
      >
        {options.map((opt) => {
          const Icon = opt.icon;
          const active = opt.id === (isDark ? 'dark' : 'light');
          return (
            <button
              key={opt.id}
              type="button"
              onClick={(e) => handleSelect(e, opt.id)}
              aria-pressed={active}
              className={`relative px-3 py-1.5 rounded-full text-[11px] font-semibold inline-flex items-center gap-1.5 transition-colors whitespace-nowrap cursor-pointer ${
                active ? 'text-foreground' : 'text-secondary-text hover:text-foreground'
              }`}
            >
              {active && (
                <motion.span
                  layoutId={`${layoutGroup}-seg-thumb`}
                  transition={SPRING_SOFT}
                  className="absolute inset-0 rounded-full bg-surface border border-border shadow-sm"
                />
              )}
              <span
                aria-hidden="true"
                className="relative z-10 w-2.5 h-2.5 rounded-full border border-border-strong shrink-0"
                style={{ backgroundColor: opt.swatch }}
              />
              <Icon className="relative z-10 w-3 h-3 shrink-0" />
              <span className="relative z-10">{opt.label}</span>
            </button>
          );
        })}
      </div>
    );
  }

  return (
    <div
      role="group"
      aria-label="Color theme switcher"
      className="relative inline-flex items-center h-9 p-1 rounded-full border border-border bg-surface-muted/90 backdrop-blur-sm shadow-xs shrink-0"
    >
      {[
        { id: 'light', label: 'Warm Alabaster light theme', icon: Sun },
        { id: 'dark', label: 'Midnight Emerald dark theme', icon: Moon },
      ].map((opt) => {
        const Icon = opt.icon;
        const active = opt.id === (isDark ? 'dark' : 'light');
        return (
          <button
            key={opt.id}
            type="button"
            onClick={(e) => handleSelect(e, opt.id)}
            aria-label={opt.label}
            aria-pressed={active}
            title={opt.label}
            className={`relative w-7 h-7 rounded-full flex items-center justify-center transition-colors cursor-pointer ${
              active ? 'text-primary' : 'text-muted-text hover:text-foreground'
            }`}
          >
            {active && (
              <motion.span
                layoutId={`${layoutGroup}-pill-thumb`}
                transition={SPRING_SOFT}
                className="absolute inset-0 rounded-full bg-surface border border-primary/35 shadow-sm"
              />
            )}
            <motion.span
              animate={{
                scale: active ? 1 : 0.88,
                rotate: active ? 0 : opt.id === 'dark' ? -20 : 20,
              }}
              transition={SPRING_SOFT}
              className="relative z-10 inline-flex"
            >
              <Icon className="w-3.5 h-3.5" />
            </motion.span>
          </button>
        );
      })}
    </div>
  );
}
