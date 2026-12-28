import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  BarChart3,
  Check,
  CheckCircle2,
  CheckSquare,
  LayoutGrid,
  Menu,
  PlayCircle,
  ShoppingBag,
  Sparkles,
  Users,
  X,
} from 'lucide-react';
import { BrandLogo } from '../components/common/BrandLogo.jsx';
import { LandingPreview } from '../components/dashboard/LandingPreview.jsx';
import { ThemeToggle } from '../components/common/ThemeToggle.jsx';
import { HeroBackground } from '../components/dashboard/HeroBackground.jsx';
import {
  EASE_OUT,
  Reveal,
  SPRING_SOFT,
  StaggerGroup,
  StaggerItem,
} from '../components/common/MotionPrimitives.jsx';
import { useAuth } from '../context/AuthContext.jsx';
import { useWorkspace } from '../context/WorkspaceContext.jsx';

const NAV_LINKS = [
  { href: '#platform', label: 'Platform' },
  { href: '#assistant', label: 'AI Assistant' },
  { href: '#pricing', label: 'Pricing' },
  { href: '#demo', label: 'Live Demo' },
];

const OPERATORS = ['Northstar', 'Vanguard Labs', 'Meridian Ops', 'Apex Retail', 'Kestrel Cloud'];

const METRICS = [
  {
    value: '14 hrs',
    tone: 'text-primary',
    title: 'Saved per week',
    detail: 'Less manual spreadsheet reconciliation across CRM and orders.',
  },
  {
    value: '99.98%',
    tone: 'text-secondary',
    title: 'Platform uptime',
    detail: 'Enterprise-grade reliability for mission-critical daily operations.',
  },
  {
    value: '+24%',
    tone: 'text-secondary',
    title: 'Faster fulfillment',
    detail: 'Teams resolve pending orders and client follow-ups in one view.',
  },
];

const TESTIMONIALS = [
  {
    quote:
      'We replaced four separate tools with BusinessFlow AI. Having customer lifetime value right next to order fulfillment changed how we prioritize VIP accounts.',
    initials: 'EL',
    name: 'Elena Lindqvist',
    role: 'COO, Nordik Supply Co.',
    tone: 'text-primary',
  },
  {
    quote:
      'The AI Assistant is the first thing I check every morning. Asking why Tuesday revenue spiked and getting a real, sourced breakdown saves our team hours.',
    initials: 'MR',
    name: 'Marcus Reyes',
    role: 'Founder, Veloce Studio',
    tone: 'text-secondary',
  },
  {
    quote:
      'Clean, fast, and calm under pressure. Our operations and finance leads finally look at the same numbers without waiting for Friday exports.',
    initials: 'PS',
    name: 'Priya Sundaram',
    role: 'Head of Ops, Kestrel Labs',
    tone: 'text-foreground',
  },
];

export function LandingPage() {
  const { user } = useAuth();
  const { theme, setThemeMode } = useWorkspace();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [billing, setBilling] = useState('monthly');
  const [salesOpen, setSalesOpen] = useState(false);
  const [salesForm, setSalesForm] = useState({ name: '', email: '', notes: '' });
  const [salesError, setSalesError] = useState('');
  const [salesSent, setSalesSent] = useState(false);

  const handleSetTheme = (nextMode) => {
    void setThemeMode(nextMode);
  };

  const proPrice = billing === 'annual' ? '$23' : '$29';
  const entPrice = billing === 'annual' ? '$79' : '$99';

  const handleSalesSubmit = (e) => {
    e.preventDefault();
    if (salesForm.name.trim().length < 2) {
      setSalesError('Please enter your name.');
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(salesForm.email.trim())) {
      setSalesError('Please enter a valid work email.');
      return;
    }
    setSalesError('');
    setSalesSent(true);
  };

  const closeSalesModal = () => {
    setSalesOpen(false);
    setSalesSent(false);
    setSalesError('');
    setSalesForm({ name: '', email: '', notes: '' });
  };

  return (
    <div id="top" className="min-h-dvh bg-background text-foreground flex flex-col">
      {/* Header */}
      <header className="sticky top-0 z-40 h-16 bg-background/90 backdrop-blur-md border-b border-border/80">
        <div className="max-w-[1280px] h-full mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between gap-6">
          <a href="#top" className="shrink-0 whitespace-nowrap">
            <div className="flex items-center gap-2">
              <BrandLogo compact />
              <span className="font-display font-bold tracking-tight text-foreground text-base whitespace-nowrap">
                BusinessFlow
              </span>
              <span className="px-1.5 py-0.5 rounded bg-primary-container border border-primary/35 text-[10px] font-bold text-primary leading-none">
                AI
              </span>
            </div>
          </a>

          <nav className="hidden md:flex items-center gap-7 text-sm text-secondary-text" aria-label="Main navigation">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="hover:text-foreground transition-colors whitespace-nowrap shrink-0"
              >
                {link.label}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-2 sm:gap-3 shrink-0">
            <ThemeToggle theme={theme} onChange={handleSetTheme} variant="pill" layoutGroup="landing-header-theme" />
            {!user && (
              <Link
                to="/login"
                className="hidden sm:inline-flex text-sm font-medium text-foreground hover:text-primary transition-colors whitespace-nowrap shrink-0 px-2"
              >
                Sign In
              </Link>
            )}
            <Link
              to={user ? '/' : '/register'}
              className="hidden sm:inline-flex items-center justify-center h-9 px-4 rounded-lg bg-primary text-primary-foreground text-xs font-semibold hover:opacity-90 transition-opacity whitespace-nowrap shrink-0"
            >
              {user ? 'Open Workspace' : 'Start Free Trial'}
            </Link>
            <button
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              className="md:hidden w-9 h-9 rounded-lg border border-border bg-surface flex items-center justify-center text-foreground cursor-pointer"
              aria-label={mobileMenuOpen ? 'Close menu' : 'Open menu'}
              aria-expanded={mobileMenuOpen}
            >
              {mobileMenuOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
            </button>
          </div>
        </div>

        <AnimatePresence>
          {mobileMenuOpen && (
            <motion.div
              initial={{ opacity: 0, y: -8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.18, ease: EASE_OUT }}
              className="md:hidden bg-background border-b border-border px-4 py-4 space-y-2 shadow-xl"
            >
              {NAV_LINKS.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className="block py-2 text-sm text-secondary-text hover:text-foreground border-b border-border/50 last:border-b-0"
                >
                  {link.label}
                </a>
              ))}
              <div className="pt-2 flex flex-col gap-2">
                {!user && (
                  <Link
                    to="/login"
                    onClick={() => setMobileMenuOpen(false)}
                    className="w-full h-10 rounded-lg border border-border bg-surface text-sm font-medium text-foreground inline-flex items-center justify-center"
                  >
                    Sign In
                  </Link>
                )}
                <Link
                  to={user ? '/' : '/register'}
                  onClick={() => setMobileMenuOpen(false)}
                  className="w-full h-10 rounded-lg bg-primary text-primary-foreground text-sm font-semibold inline-flex items-center justify-center"
                >
                  {user ? 'Open Workspace' : 'Start Free Trial'}
                </Link>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </header>

      <main className="flex-1">
        {/* Hero Section */}
        <section className="relative overflow-hidden">
          <HeroBackground />

          <div className="relative z-10 max-w-[1160px] mx-auto px-4 sm:px-6 lg:px-8 pt-12 sm:pt-16 lg:pt-20 pb-14 sm:pb-20 text-center">
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, ease: EASE_OUT }}
              className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full border border-border bg-surface/80 text-xs font-medium text-primary mb-6"
            >
              <span>BusinessFlow AI · Enterprise Suite</span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.48, delay: 0.06, ease: EASE_OUT }}
              className="font-display font-bold text-[clamp(2.15rem,5vw,3.75rem)] leading-[1.08] tracking-tight text-foreground max-w-4xl mx-auto"
            >
              Your business. One intelligent workspace.
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.46, delay: 0.14, ease: EASE_OUT }}
              className="mt-5 text-sm sm:text-base lg:text-[17px] text-secondary-text leading-relaxed max-w-2xl mx-auto"
            >
              Unify customers, orders, team tasks, and real-time financial analytics with an AI business analyst built for modern startups and growing companies.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.44, delay: 0.22, ease: EASE_OUT }}
              className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-3.5"
            >
              <Link
                to={user ? '/' : '/register'}
                className="w-full sm:w-auto h-11 px-6 rounded-lg bg-primary text-primary-foreground text-sm font-semibold hover:opacity-90 transition-opacity inline-flex items-center justify-center gap-2 whitespace-nowrap"
              >
                <span>{user ? 'Open Workspace' : 'Get Started Free'}</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
              <a
                href="#demo"
                className="w-full sm:w-auto h-11 px-6 rounded-lg border border-border-strong bg-surface hover:bg-surface-elevated text-sm font-semibold text-foreground transition-colors inline-flex items-center justify-center gap-2 whitespace-nowrap"
              >
                <LayoutGrid className="w-4 h-4 text-secondary" />
                <span>Explore Live Workspace</span>
              </a>
            </motion.div>

            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.4, delay: 0.3 }}
              className="mt-4 text-xs text-muted-text"
            >
              14-day free trial · No credit card required · SOC 2 Type II ready
            </motion.p>

            <motion.div
              id="demo"
              initial={{ opacity: 0, y: 24, scale: 0.985 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              transition={{ duration: 0.62, delay: 0.28, ease: EASE_OUT }}
              className="mt-10 sm:mt-14 scroll-mt-20"
            >
              <LandingPreview />
            </motion.div>
          </div>
        </section>

        {/* Trusted By Strip */}
        <section className="border-t border-b border-border bg-sidebar/50">
          <Reveal className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 py-7 flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
            <p className="text-[11px] font-semibold tracking-wider text-muted-text uppercase shrink-0">
              Trusted by modern operators
            </p>
            <div className="flex flex-wrap items-center gap-x-8 gap-y-2.5 text-sm sm:text-base font-display font-semibold text-secondary-text">
              {OPERATORS.map((name) => (
                <span key={name} className="whitespace-nowrap hover:text-foreground transition-colors">
                  {name}
                </span>
              ))}
            </div>
          </Reveal>
        </section>

        {/* Every Core Workflow Connected */}
        <section id="platform" className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-24 scroll-mt-16">
          <Reveal className="max-w-xl space-y-2.5 mb-10">
            <h2 className="font-display font-bold text-[clamp(1.65rem,3vw,2.25rem)] leading-tight tracking-tight text-foreground">
              Every core workflow, connected
            </h2>
            <p className="text-sm sm:text-base text-secondary-text leading-relaxed">
              Replace fragmented spreadsheets and disconnected tools with a single source of truth for your entire operation.
            </p>
          </Reveal>

          <StaggerGroup className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <StaggerItem className="flex">
              <motion.article
                whileHover={{ y: -3 }}
                transition={{ duration: 0.2, ease: EASE_OUT }}
                className="w-full rounded-xl border border-border bg-surface p-6 sm:p-7 flex flex-col justify-between gap-6"
              >
                <div className="space-y-4">
                  <div className="flex items-center justify-between gap-3">
                    <div className="w-10 h-10 rounded-lg bg-primary-container border border-primary/30 flex items-center justify-center shrink-0">
                      <Users className="w-5 h-5 text-primary" />
                    </div>
                    <span className="px-2.5 py-1 rounded-full border border-border bg-surface-muted text-[11px] font-mono text-secondary-text tabular-nums">
                      2,486 accounts
                    </span>
                  </div>
                  <div className="space-y-2">
                    <h3 className="font-display font-semibold text-lg text-foreground">Customer CRM & Profiles</h3>
                    <p className="text-sm text-secondary-text leading-relaxed">
                      Track lifetime spend, order history, and account health across Enterprise, Small Business, and Freelancer segments.
                    </p>
                  </div>
                  <div className="rounded-lg border border-border bg-background/70 divide-y divide-border text-xs">
                    <div className="px-3.5 py-2.5 flex items-center justify-between gap-3">
                      <div className="flex items-center gap-2.5 min-w-0">
                        <span className="w-6 h-6 rounded-full bg-surface-elevated border border-border flex items-center justify-center text-[10px] font-semibold text-foreground shrink-0">
                          EL
                        </span>
                        <span className="font-medium text-foreground truncate">Elena Rostova · Vanguard</span>
                      </div>
                      <span className="font-mono font-semibold text-primary tabular-nums shrink-0">$14,820</span>
                    </div>
                    <div className="px-3.5 py-2.5 flex items-center justify-between gap-3">
                      <div className="flex items-center gap-2.5 min-w-0">
                        <span className="w-6 h-6 rounded-full bg-surface-elevated border border-border flex items-center justify-center text-[10px] font-semibold text-foreground shrink-0">
                          MV
                        </span>
                        <span className="font-medium text-foreground truncate">Marcus Vance · Meridian</span>
                      </div>
                      <span className="font-mono font-semibold text-success tabular-nums shrink-0">$9,450</span>
                    </div>
                  </div>
                </div>
                <Link to="/customers" className="text-xs font-semibold text-primary hover:underline inline-flex items-center gap-1 w-fit">
                  Open Customers →
                </Link>
              </motion.article>
            </StaggerItem>

            <StaggerItem className="flex">
              <motion.article
                whileHover={{ y: -3 }}
                transition={{ duration: 0.2, ease: EASE_OUT }}
                className="w-full rounded-xl border border-border bg-surface p-6 sm:p-7 flex flex-col justify-between gap-6"
              >
                <div className="space-y-4">
                  <div className="flex items-center justify-between gap-3">
                    <div className="w-10 h-10 rounded-lg bg-secondary-container border border-secondary/30 flex items-center justify-center shrink-0">
                      <ShoppingBag className="w-5 h-5 text-secondary" />
                    </div>
                    <span className="px-2.5 py-1 rounded-full border border-border bg-surface-muted text-[11px] font-mono text-secondary-text tabular-nums">
                      $284,650 vol
                    </span>
                  </div>
                  <div className="space-y-2">
                    <h3 className="font-display font-semibold text-lg text-foreground">Order & Fulfillment Pipeline</h3>
                    <p className="text-sm text-secondary-text leading-relaxed">
                      Monitor payment status, shipping milestones, and order timelines with instant filtering and detail drawers.
                    </p>
                  </div>
                  <div className="rounded-lg border border-border bg-background/70 divide-y divide-border text-xs">
                    <div className="px-3.5 py-2.5 flex items-center justify-between gap-3">
                      <span className="font-mono font-medium text-foreground">#ORD-8492</span>
                      <span className="px-2 py-0.5 rounded-full bg-success-container text-on-success-container text-[11px] font-medium">
                        Delivered
                      </span>
                      <span className="font-mono font-semibold text-foreground tabular-nums">$1,480.00</span>
                    </div>
                    <div className="px-3.5 py-2.5 flex items-center justify-between gap-3">
                      <span className="font-mono font-medium text-foreground">#ORD-8491</span>
                      <span className="px-2 py-0.5 rounded-full bg-warning-container text-on-warning-container text-[11px] font-medium">
                        Processing
                      </span>
                      <span className="font-mono font-semibold text-foreground tabular-nums">$3,240.00</span>
                    </div>
                  </div>
                </div>
                <Link to="/orders" className="text-xs font-semibold text-primary hover:underline inline-flex items-center gap-1 w-fit">
                  Open Orders →
                </Link>
              </motion.article>
            </StaggerItem>

            <StaggerItem className="flex">
              <motion.article
                whileHover={{ y: -3 }}
                transition={{ duration: 0.2, ease: EASE_OUT }}
                className="w-full rounded-xl border border-border bg-surface p-6 sm:p-7 flex flex-col justify-between gap-6"
              >
                <div className="space-y-4">
                  <div className="flex items-center justify-between gap-3">
                    <div className="w-10 h-10 rounded-lg bg-primary-container border border-primary/30 flex items-center justify-center shrink-0">
                      <CheckSquare className="w-5 h-5 text-primary" />
                    </div>
                    <span className="px-2.5 py-1 rounded-full border border-border bg-surface-muted text-[11px] font-mono text-secondary-text tabular-nums">
                      102 completed
                    </span>
                  </div>
                  <div className="space-y-2">
                    <h3 className="font-display font-semibold text-lg text-foreground">Tasks & Kanban Execution</h3>
                    <p className="text-sm text-secondary-text leading-relaxed">
                      Keep projects moving with drag-and-drop Kanban boards, subtasks, priority badges, and team assignments.
                    </p>
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
                    <div className="rounded-lg border border-border bg-background/70 p-3 space-y-2">
                      <span className="inline-flex px-2 py-0.5 rounded bg-danger-container text-on-danger-container text-[10px] font-semibold">
                        High
                      </span>
                      <p className="font-semibold text-foreground">Q4 Tax Prep</p>
                    </div>
                    <div className="rounded-lg border border-border bg-background/70 p-3 space-y-2">
                      <span className="inline-flex px-2 py-0.5 rounded bg-warning-container text-on-warning-container text-[10px] font-semibold">
                        In Review
                      </span>
                      <p className="font-semibold text-foreground">CRM Integration</p>
                    </div>
                  </div>
                </div>
                <Link to="/tasks" className="text-xs font-semibold text-primary hover:underline inline-flex items-center gap-1 w-fit">
                  Open Tasks →
                </Link>
              </motion.article>
            </StaggerItem>

            <StaggerItem className="flex">
              <motion.article
                whileHover={{ y: -3 }}
                transition={{ duration: 0.2, ease: EASE_OUT }}
                className="w-full rounded-xl border border-border bg-surface p-6 sm:p-7 flex flex-col justify-between gap-6"
              >
                <div className="space-y-4">
                  <div className="flex items-center justify-between gap-3">
                    <div className="w-10 h-10 rounded-lg bg-secondary-container border border-secondary/30 flex items-center justify-center shrink-0">
                      <BarChart3 className="w-5 h-5 text-secondary" />
                    </div>
                    <span className="px-2.5 py-1 rounded-full border border-border bg-surface-muted text-[11px] font-mono text-secondary-text">
                      Real-time
                    </span>
                  </div>
                  <div className="space-y-2">
                    <h3 className="font-display font-semibold text-lg text-foreground">Executive Analytics</h3>
                    <p className="text-sm text-secondary-text leading-relaxed">
                      Compare periods, inspect category breakdowns, and export board-ready revenue reports in one click.
                    </p>
                  </div>
                  <div className="rounded-lg border border-border bg-background/70 p-3.5 space-y-3 text-xs">
                    <div className="space-y-1.5">
                      <div className="flex items-center justify-between">
                        <span className="text-secondary-text">Software</span>
                        <span className="font-mono font-semibold text-foreground tabular-nums">42%</span>
                      </div>
                      <div className="h-1.5 rounded-full bg-surface-muted overflow-hidden">
                        <motion.div
                          initial={{ width: 0 }}
                          whileInView={{ width: '42%' }}
                          viewport={{ once: true }}
                          transition={{ duration: 0.7, ease: EASE_OUT }}
                          className="h-full rounded-full bg-primary"
                        />
                      </div>
                    </div>
                    <div className="space-y-1.5">
                      <div className="flex items-center justify-between">
                        <span className="text-secondary-text">Consulting</span>
                        <span className="font-mono font-semibold text-foreground tabular-nums">28%</span>
                      </div>
                      <div className="h-1.5 rounded-full bg-surface-muted overflow-hidden">
                        <motion.div
                          initial={{ width: 0 }}
                          whileInView={{ width: '28%' }}
                          viewport={{ once: true }}
                          transition={{ duration: 0.7, delay: 0.12, ease: EASE_OUT }}
                          className="h-full rounded-full bg-secondary"
                        />
                      </div>
                    </div>
                  </div>
                </div>
                <Link to="/analytics" className="text-xs font-semibold text-primary hover:underline inline-flex items-center gap-1 w-fit">
                  Open Analytics →
                </Link>
              </motion.article>
            </StaggerItem>
          </StaggerGroup>
        </section>

        {/* AI Assistant Spotlight */}
        <section id="assistant" className="border-t border-b border-border bg-sidebar/40 scroll-mt-16">
          <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-24">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
              <Reveal className="lg:col-span-5 space-y-6">
                <span className="inline-flex px-3 py-1 rounded-md border border-primary/30 bg-primary-container/50 text-xs font-medium text-primary">
                  AI Business Assistant
                </span>

                <h2 className="font-display font-bold text-[clamp(1.65rem,3vw,2.25rem)] leading-tight tracking-tight text-foreground">
                  Ask plain questions. Get executive-grade answers.
                </h2>

                <p className="text-sm sm:text-base text-secondary-text leading-relaxed">
                  Your built-in analyst reads live orders, customer cohorts, and open tasks to surface actionable insights without writing a single query.
                </p>

                <ul className="space-y-3 text-sm text-foreground">
                  <li className="flex items-start gap-2.5">
                    <CheckCircle2 className="w-4 h-4 text-secondary shrink-0 mt-0.5" />
                    <span>Instant monthly revenue & retention summaries</span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <CheckCircle2 className="w-4 h-4 text-secondary shrink-0 mt-0.5" />
                    <span>Proactive alerts on pending orders and overdue tasks</span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <CheckCircle2 className="w-4 h-4 text-secondary shrink-0 mt-0.5" />
                    <span>Save key insights directly to your workspace history</span>
                  </li>
                </ul>

                <div className="pt-1">
                  <Link
                    to="/assistant"
                    className="h-11 px-5 rounded-lg bg-primary text-primary-foreground text-sm font-semibold hover:opacity-90 transition-opacity inline-flex items-center gap-2 whitespace-nowrap"
                  >
                    <span>Try AI Assistant</span>
                    <Sparkles className="w-4 h-4" />
                  </Link>
                </div>
              </Reveal>

              <Reveal delay={0.1} className="lg:col-span-7">
                <div className="rounded-2xl border border-border bg-surface p-5 sm:p-7 space-y-5 shadow-xl">
                  <div className="flex justify-end">
                    <div className="rounded-lg border border-primary/40 bg-primary-container/60 px-4 py-2.5 text-xs sm:text-sm font-medium text-on-primary-container">
                      How is my business performing this month?
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <div className="w-9 h-9 rounded-lg bg-primary-container/60 border border-primary/35 flex items-center justify-center shrink-0">
                      <Sparkles className="w-4 h-4 text-primary" />
                    </div>
                    <div className="flex-1 min-w-0 rounded-xl border border-border bg-background/80 p-4 sm:p-5 space-y-4">
                      <p className="text-xs sm:text-sm text-foreground leading-relaxed">
                        Revenue is up <span className="font-semibold text-success tabular-nums">+18.6%</span> this month, driven by Enterprise renewals.
                      </p>

                      <div className="grid grid-cols-1 min-[420px]:grid-cols-2 gap-3">
                        <div className="rounded-lg border border-border bg-surface p-3.5">
                          <p className="text-[11px] text-muted-text">Total Revenue</p>
                          <p className="font-display font-bold text-lg sm:text-xl text-primary tabular-nums mt-0.5">
                            $284,650
                          </p>
                        </div>
                        <div className="rounded-lg border border-border bg-surface p-3.5">
                          <p className="text-[11px] text-muted-text">New Customers</p>
                          <p className="font-display font-bold text-lg sm:text-xl text-foreground tabular-nums mt-0.5">
                            184
                          </p>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </Reveal>
            </div>
          </div>
        </section>

        {/* Metrics & Testimonials */}
        <section className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-24 space-y-6">
          <StaggerGroup className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {METRICS.map((item) => (
              <StaggerItem key={item.title}>
                <div className="h-full rounded-xl border border-border bg-surface p-6 sm:p-7 space-y-2">
                  <p className={`font-display font-bold text-3xl sm:text-[34px] tabular-nums tracking-tight ${item.tone}`}>
                    {item.value}
                  </p>
                  <p className="font-display font-semibold text-sm text-foreground">{item.title}</p>
                  <p className="text-xs text-secondary-text leading-relaxed">{item.detail}</p>
                </div>
              </StaggerItem>
            ))}
          </StaggerGroup>

          <StaggerGroup delay={0.08} className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {TESTIMONIALS.map((item) => (
              <StaggerItem key={item.name} className="flex">
                <article className="w-full rounded-xl border border-border bg-surface p-6 sm:p-7 flex flex-col justify-between gap-6">
                  <p className="text-sm text-foreground leading-relaxed">“{item.quote}”</p>
                  <div className="flex items-center gap-3">
                    <span className={`w-9 h-9 rounded-full bg-surface-muted border border-border flex items-center justify-center text-xs font-semibold shrink-0 ${item.tone}`}>
                      {item.initials}
                    </span>
                    <div className="min-w-0">
                      <p className="text-xs font-semibold text-foreground truncate">{item.name}</p>
                      <p className="text-[11px] text-muted-text truncate">{item.role}</p>
                    </div>
                  </div>
                </article>
              </StaggerItem>
            ))}
          </StaggerGroup>
        </section>

        {/* Pricing */}
        <section id="pricing" className="border-t border-border bg-sidebar/30 scroll-mt-16">
          <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-24">
            <Reveal className="text-center space-y-3 max-w-xl mx-auto">
              <h2 className="font-display font-bold text-[clamp(1.65rem,3vw,2.25rem)] leading-tight tracking-tight text-foreground">
                Simple, transparent pricing
              </h2>
              <p className="text-sm sm:text-base text-secondary-text">
                Start free and scale as your customers, orders, and team grow.
              </p>

              <div className="pt-3 flex justify-center">
                <div className="inline-flex items-center gap-1 p-1 rounded-lg border border-border bg-surface">
                  {[
                    { id: 'monthly', label: 'Monthly' },
                    { id: 'annual', label: 'Annual (Save 20%)' },
                  ].map((option) => {
                    const active = billing === option.id;
                    return (
                      <button
                        key={option.id}
                        type="button"
                        onClick={() => setBilling(option.id)}
                        className={`relative px-3.5 py-1.5 rounded-md text-xs font-semibold transition-colors whitespace-nowrap cursor-pointer ${
                          active ? 'text-foreground' : 'text-secondary-text hover:text-foreground'
                        }`}
                      >
                        {active && (
                          <motion.span
                            layoutId="landing-billing-pill"
                            transition={SPRING_SOFT}
                            className="absolute inset-0 rounded-md bg-surface-elevated border border-border"
                          />
                        )}
                        <span className="relative z-10">{option.label}</span>
                      </button>
                    );
                  })}
                </div>
              </div>
            </Reveal>

            <StaggerGroup className="mt-12 grid grid-cols-1 lg:grid-cols-3 gap-6 items-stretch">
              <StaggerItem className="flex">
                <article className="w-full rounded-xl border border-border bg-surface p-6 sm:p-7 flex flex-col justify-between gap-8">
                  <div className="space-y-5">
                    <div>
                      <h3 className="font-display font-semibold text-base text-foreground">Starter</h3>
                      <p className="text-xs text-secondary-text mt-1">For solo founders and freelancers.</p>
                    </div>
                    <div className="flex items-baseline gap-1">
                      <span className="font-display font-bold text-4xl text-foreground tabular-nums">$0</span>
                      <span className="text-xs text-muted-text">/month</span>
                    </div>
                    <ul className="space-y-2.5 text-xs text-secondary-text">
                      <li className="flex items-center gap-2">
                        <Check className="w-3.5 h-3.5 text-secondary shrink-0" />
                        <span>Up to 100 customers</span>
                      </li>
                      <li className="flex items-center gap-2">
                        <Check className="w-3.5 h-3.5 text-secondary shrink-0" />
                        <span>Order & task tracking</span>
                      </li>
                      <li className="flex items-center gap-2">
                        <Check className="w-3.5 h-3.5 text-secondary shrink-0" />
                        <span>50 AI Assistant queries/mo</span>
                      </li>
                    </ul>
                  </div>
                  <Link
                    to="/register"
                    className="w-full h-10 rounded-lg border border-border-strong bg-surface-elevated hover:bg-surface-muted text-xs font-semibold text-foreground inline-flex items-center justify-center transition-colors"
                  >
                    Start Free
                  </Link>
                </article>
              </StaggerItem>

              <StaggerItem className="flex">
                <article className="w-full rounded-xl border border-primary/60 bg-surface-elevated p-6 sm:p-7 flex flex-col justify-between gap-8 shadow-lg">
                  <div className="space-y-5">
                    <div className="flex items-start justify-between gap-3">
                      <div>
                        <h3 className="font-display font-semibold text-base text-foreground">Professional</h3>
                        <p className="text-xs text-secondary-text mt-1">For growing teams and startups.</p>
                      </div>
                      <span className="px-2.5 py-0.5 rounded-full bg-primary-container border border-primary/40 text-[11px] font-semibold text-primary whitespace-nowrap shrink-0">
                        Most Popular
                      </span>
                    </div>
                    <div className="flex items-baseline gap-1">
                      <AnimatePresence mode="wait">
                        <motion.span
                          key={proPrice}
                          initial={{ opacity: 0, y: 6 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={{ opacity: 0, y: -6 }}
                          transition={{ duration: 0.16 }}
                          className="font-display font-bold text-4xl text-primary tabular-nums inline-block"
                        >
                          {proPrice}
                        </motion.span>
                      </AnimatePresence>
                      <span className="text-xs text-muted-text">/month</span>
                    </div>
                    <ul className="space-y-2.5 text-xs text-foreground">
                      <li className="flex items-center gap-2">
                        <Check className="w-3.5 h-3.5 text-primary shrink-0" />
                        <span className="font-medium">Unlimited customers & orders</span>
                      </li>
                      <li className="flex items-center gap-2">
                        <Check className="w-3.5 h-3.5 text-primary shrink-0" />
                        <span className="font-medium">Up to 15 team members</span>
                      </li>
                      <li className="flex items-center gap-2">
                        <Check className="w-3.5 h-3.5 text-primary shrink-0" />
                        <span className="font-medium">5,000 AI Assistant queries/mo</span>
                      </li>
                      <li className="flex items-center gap-2">
                        <Check className="w-3.5 h-3.5 text-primary shrink-0" />
                        <span className="font-medium">Stripe, Slack & Google integrations</span>
                      </li>
                    </ul>
                  </div>
                  <Link
                    to="/register"
                    className="w-full h-10 rounded-lg bg-primary text-primary-foreground text-xs font-semibold hover:opacity-90 inline-flex items-center justify-center transition-opacity"
                  >
                    Start 14-Day Trial
                  </Link>
                </article>
              </StaggerItem>

              <StaggerItem className="flex">
                <article className="w-full rounded-xl border border-border bg-surface p-6 sm:p-7 flex flex-col justify-between gap-8">
                  <div className="space-y-5">
                    <div>
                      <h3 className="font-display font-semibold text-base text-foreground">Enterprise</h3>
                      <p className="text-xs text-secondary-text mt-1">For scaled multi-team operations.</p>
                    </div>
                    <div className="flex items-baseline gap-1">
                      <AnimatePresence mode="wait">
                        <motion.span
                          key={entPrice}
                          initial={{ opacity: 0, y: 6 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={{ opacity: 0, y: -6 }}
                          transition={{ duration: 0.16 }}
                          className="font-display font-bold text-4xl text-foreground tabular-nums inline-block"
                        >
                          {entPrice}
                        </motion.span>
                      </AnimatePresence>
                      <span className="text-xs text-muted-text">/month</span>
                    </div>
                    <ul className="space-y-2.5 text-xs text-secondary-text">
                      <li className="flex items-center gap-2">
                        <Check className="w-3.5 h-3.5 text-secondary shrink-0" />
                        <span>Unlimited team members</span>
                      </li>
                      <li className="flex items-center gap-2">
                        <Check className="w-3.5 h-3.5 text-secondary shrink-0" />
                        <span>Unlimited AI insights & exports</span>
                      </li>
                      <li className="flex items-center gap-2">
                        <Check className="w-3.5 h-3.5 text-secondary shrink-0" />
                        <span>SAML SSO & dedicated support</span>
                      </li>
                    </ul>
                  </div>
                  <button
                    type="button"
                    onClick={() => setSalesOpen(true)}
                    className="w-full h-10 rounded-lg border border-border-strong bg-surface-elevated hover:bg-surface-muted text-xs font-semibold text-foreground inline-flex items-center justify-center transition-colors cursor-pointer"
                  >
                    Contact Sales
                  </button>
                </article>
              </StaggerItem>
            </StaggerGroup>
          </div>
        </section>

        {/* Bottom CTA Banner */}
        <section className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-20">
          <Reveal>
            <div
              className="rounded-2xl border border-border px-6 sm:px-10 py-14 sm:py-16 text-center space-y-5"
              style={{
                background:
                  'linear-gradient(135deg, var(--bg-surface) 0%, var(--bg-sidebar) 55%, var(--bg-surface-elevated) 100%)',
              }}
            >
              <p className="text-xs font-medium text-primary">14-day free trial · No card required</p>
              <h2 className="font-display font-bold text-[clamp(1.65rem,3.4vw,2.5rem)] leading-tight tracking-tight text-foreground max-w-2xl mx-auto">
                Ready to run your business with clarity?
              </h2>
              <p className="text-sm sm:text-base text-secondary-text max-w-xl mx-auto">
                Join thousands of founders and operations teams using BusinessFlow AI every day.
              </p>
              <div className="pt-2 flex flex-col sm:flex-row items-center justify-center gap-3.5">
                <Link
                  to={user ? '/' : '/register'}
                  className="w-full sm:w-auto h-11 px-6 rounded-lg bg-primary text-primary-foreground text-sm font-semibold hover:opacity-90 transition-opacity inline-flex items-center justify-center whitespace-nowrap"
                >
                  {user ? 'Open Workspace' : 'Create Free Account'}
                </Link>
                <a
                  href="#demo"
                  className="w-full sm:w-auto h-11 px-6 rounded-lg border border-border-strong bg-background/60 hover:bg-surface-elevated text-sm font-semibold text-foreground transition-colors inline-flex items-center justify-center gap-2 whitespace-nowrap"
                >
                  <PlayCircle className="w-4 h-4 text-secondary" />
                  <span>Explore Live Workspace</span>
                </a>
              </div>
            </div>
          </Reveal>
        </section>
      </main>

      {/* Footer */}
      <footer className="border-t border-border bg-background">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 py-6 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 text-xs text-muted-text">
          <p>
            <span className="font-display font-semibold text-foreground mr-2">BusinessFlow AI</span>
            © {new Date().getFullYear()} All rights reserved.
          </p>
          <div className="flex flex-wrap items-center gap-4 sm:gap-5">
            <ThemeToggle theme={theme} onChange={handleSetTheme} variant="segmented" layoutGroup="landing-footer-theme" />
            <Link to="/login" className="hover:text-foreground transition-colors">
              Sign In
            </Link>
            <Link to="/register" className="hover:text-foreground transition-colors">
              Create Account
            </Link>
            <Link to={user ? '/' : '/dashboard'} className="hover:text-foreground transition-colors">
              Workspace
            </Link>
          </div>
        </div>
      </footer>

      {/* Contact Sales Modal */}
      <AnimatePresence>
        {salesOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.16 }}
            className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4"
            role="dialog"
            aria-modal="true"
            aria-labelledby="sales-modal-title"
            onClick={closeSalesModal}
          >
            <motion.div
              initial={{ opacity: 0, y: 14, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 10, scale: 0.97 }}
              transition={SPRING_SOFT}
              className="w-full max-w-md rounded-xl border border-border bg-surface p-6 space-y-5 shadow-2xl"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex items-start justify-between gap-3">
                <div>
                  <h3 id="sales-modal-title" className="font-display font-bold text-lg text-foreground">
                    Contact Enterprise Sales
                  </h3>
                  <p className="text-xs text-secondary-text mt-1">
                    Tell us about your team size and rollout requirements.
                  </p>
                </div>
                <button
                  type="button"
                  onClick={closeSalesModal}
                  className="w-8 h-8 rounded-md flex items-center justify-center text-muted-text hover:text-foreground hover:bg-surface-muted cursor-pointer"
                  aria-label="Close modal"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              {salesSent ? (
                <div className="space-y-4">
                  <div className="flex items-start gap-2.5 p-3.5 rounded-lg bg-success-container text-on-success-container text-xs leading-relaxed">
                    <CheckCircle2 className="w-4 h-4 shrink-0 mt-0.5" />
                    <span>
                      Thanks, {salesForm.name.trim()}. Your Enterprise inquiry preview is saved for {salesForm.email.trim()}. You can also create a workspace right away.
                    </span>
                  </div>
                  <div className="flex justify-end gap-2">
                    <button
                      type="button"
                      onClick={closeSalesModal}
                      className="h-9 px-4 rounded-lg border border-border bg-surface-elevated text-xs font-medium text-foreground cursor-pointer"
                    >
                      Close
                    </button>
                    <Link
                      to="/register"
                      className="h-9 px-4 rounded-lg bg-primary text-primary-foreground text-xs font-semibold inline-flex items-center"
                    >
                      Create Account
                    </Link>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSalesSubmit} className="space-y-3.5">
                  {salesError && (
                    <p className="text-xs text-danger bg-danger-container/60 border border-danger/30 rounded-md px-3 py-2">
                      {salesError}
                    </p>
                  )}
                  <div className="space-y-1">
                    <label htmlFor="sales-name" className="text-xs font-medium text-secondary-text">
                      Full Name
                    </label>
                    <input
                      id="sales-name"
                      type="text"
                      value={salesForm.name}
                      onChange={(e) => setSalesForm((prev) => ({ ...prev, name: e.target.value }))}
                      placeholder="Alex Mercer"
                      className="w-full h-10 px-3 rounded-lg bg-background border border-border text-sm text-foreground placeholder:text-muted-text focus:outline-none focus:border-primary"
                    />
                  </div>
                  <div className="space-y-1">
                    <label htmlFor="sales-email" className="text-xs font-medium text-secondary-text">
                      Work Email
                    </label>
                    <input
                      id="sales-email"
                      type="email"
                      value={salesForm.email}
                      onChange={(e) => setSalesForm((prev) => ({ ...prev, email: e.target.value }))}
                      placeholder="name@company.com"
                      className="w-full h-10 px-3 rounded-lg bg-background border border-border text-sm text-foreground placeholder:text-muted-text focus:outline-none focus:border-primary"
                    />
                  </div>
                  <div className="space-y-1">
                    <label htmlFor="sales-notes" className="text-xs font-medium text-secondary-text">
                      Requirements
                    </label>
                    <textarea
                      id="sales-notes"
                      rows={3}
                      value={salesForm.notes}
                      onChange={(e) => setSalesForm((prev) => ({ ...prev, notes: e.target.value }))}
                      placeholder="SSO, team seats, custom integrations..."
                      className="w-full p-3 rounded-lg bg-background border border-border text-sm text-foreground placeholder:text-muted-text focus:outline-none focus:border-primary resize-none"
                    />
                  </div>
                  <div className="flex flex-col-reverse sm:flex-row sm:justify-end gap-2 pt-1">
                    <button
                      type="button"
                      onClick={closeSalesModal}
                      className="h-10 px-4 rounded-lg border border-border text-xs font-medium text-secondary-text hover:text-foreground cursor-pointer"
                    >
                      Cancel
                    </button>
                    <button
                      type="submit"
                      className="h-10 px-5 rounded-lg bg-primary text-primary-foreground text-xs font-semibold hover:opacity-90 cursor-pointer"
                    >
                      Send Request
                    </button>
                  </div>
                </form>
              )}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
