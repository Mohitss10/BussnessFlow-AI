import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import {
  BarChart3,
  CheckSquare,
  LayoutDashboard,
  ShoppingBag,
  Sparkles,
  Users,
} from 'lucide-react';
import { EASE_OUT, SPRING_SOFT } from '../common/MotionPrimitives.jsx';

const RAIL_ITEMS = [
  { id: 'overview', label: 'Overview', path: 'app.businessflow.ai/overview', icon: LayoutDashboard },
  { id: 'customers', label: 'Customers', path: 'app.businessflow.ai/customers', icon: Users },
  { id: 'orders', label: 'Orders', path: 'app.businessflow.ai/orders', icon: ShoppingBag },
  { id: 'tasks', label: 'Tasks', path: 'app.businessflow.ai/tasks', icon: CheckSquare },
  { id: 'analytics', label: 'Analytics', path: 'app.businessflow.ai/analytics', icon: BarChart3 },
  { id: 'assistant', label: 'AI Assistant', path: 'app.businessflow.ai/assistant', icon: Sparkles },
];

function OverviewContent({ onAskAi }) {
  return (
    <div className="space-y-4">
      <div className="rounded-lg border border-primary/30 bg-primary-container/35 px-3.5 sm:px-4 py-2.5 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 text-xs">
        <p className="text-foreground leading-snug">
          <span className="font-semibold text-primary">AI Insight:</span>{' '}
          Enterprise renewals drove{' '}
          <span className="font-semibold text-primary tabular-nums">+18.6%</span>{' '}
          month-over-month revenue growth.
        </p>
        <button
          type="button"
          onClick={onAskAi}
          className="text-primary font-semibold hover:underline whitespace-nowrap shrink-0 self-start sm:self-auto cursor-pointer"
        >
          Ask AI →
        </button>
      </div>

      <div className="grid grid-cols-1 min-[420px]:grid-cols-2 lg:grid-cols-4 gap-3">
        {[
          { label: 'Monthly Revenue', value: '$284,650', delta: '+18.6%', valueClass: 'text-primary' },
          { label: 'Active Customers', value: '2,486', delta: '+12.4%', valueClass: 'text-foreground' },
          { label: 'Orders Processed', value: '2,846', delta: '+14.8%', valueClass: 'text-foreground' },
          { label: 'Tasks Completed', value: '94.2%', delta: '102 done', valueClass: 'text-foreground' },
        ].map((kpi, idx) => (
          <motion.div
            key={kpi.label}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3, delay: idx * 0.05, ease: EASE_OUT }}
            whileHover={{ y: -2 }}
            className="rounded-lg border border-border bg-surface-muted/70 p-3.5 sm:p-4 space-y-1.5 min-w-0"
          >
            <p className="text-[11px] text-secondary-text truncate">{kpi.label}</p>
            <div className="flex items-baseline justify-between gap-2">
              <span className={`font-display font-bold text-lg sm:text-xl tabular-nums truncate ${kpi.valueClass}`}>
                {kpi.value}
              </span>
              <span className="text-[11px] font-medium text-success tabular-nums shrink-0">{kpi.delta}</span>
            </div>
          </motion.div>
        ))}
      </div>

      <div className="rounded-lg border border-border bg-surface-muted/60 p-4 sm:p-5 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h3 className="font-display font-semibold text-xs sm:text-sm text-foreground">
            Revenue Performance (Jul – Dec 2026)
          </h3>
          <div className="flex items-center gap-4 text-[11px] text-secondary-text">
            <span className="inline-flex items-center gap-1.5 whitespace-nowrap">
              <span className="w-2 h-2 rounded-full bg-primary" />
              This Period
            </span>
            <span className="inline-flex items-center gap-1.5 whitespace-nowrap">
              <span className="w-2 h-2 rounded-full bg-secondary" />
              Previous
            </span>
          </div>
        </div>

        <div className="w-full overflow-x-auto">
          <svg
            viewBox="0 0 820 185"
            className="w-full min-w-[440px] h-auto"
            role="img"
            aria-label="Revenue performance comparison chart from July to December 2026"
          >
            <defs>
              <linearGradient id="bfHeroRevFill" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="var(--brand-primary)" stopOpacity="0.22" />
                <stop offset="100%" stopColor="var(--brand-primary)" stopOpacity="0.01" />
              </linearGradient>
            </defs>

            <g stroke="var(--border-default)" strokeWidth="1" strokeDasharray="3 4" opacity="0.65">
              <line x1="56" y1="30" x2="795" y2="30" />
              <line x1="56" y1="80" x2="795" y2="80" />
              <line x1="56" y1="130" x2="795" y2="130" />
            </g>

            <g fill="var(--text-muted)" fontSize="11" fontFamily="var(--font-mono)" textAnchor="end">
              <text x="44" y="34">$300k</text>
              <text x="44" y="84">$200k</text>
              <text x="44" y="134">$100k</text>
            </g>

            <motion.path
              d="M 56 149 L 204 128 L 352 117 L 500 105 L 648 93 L 795 79"
              fill="none"
              stroke="var(--brand-secondary)"
              strokeWidth="1.75"
              strokeDasharray="5 5"
              strokeLinecap="round"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.7, delay: 0.15 }}
            />

            <motion.path
              d="M 56 140 L 204 114 L 352 94 L 500 72 L 648 48 L 795 16 L 795 156 L 56 156 Z"
              fill="url(#bfHeroRevFill)"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.6, delay: 0.25 }}
            />

            <motion.path
              d="M 56 140 L 204 114 L 352 94 L 500 72 L 648 48 L 795 16"
              fill="none"
              stroke="var(--brand-primary)"
              strokeWidth="2.4"
              strokeLinecap="round"
              strokeLinejoin="round"
              initial={{ pathLength: 0 }}
              animate={{ pathLength: 1 }}
              transition={{ duration: 0.9, ease: EASE_OUT }}
            />

            {[
              [352, 94],
              [648, 48],
              [795, 16],
            ].map(([cx, cy], idx) => (
              <motion.circle
                key={idx}
                cx={cx}
                cy={cy}
                r="4"
                fill="var(--bg-surface-muted)"
                stroke="var(--brand-primary)"
                strokeWidth="2.2"
                initial={{ scale: 0, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ delay: 0.45 + idx * 0.12, ...SPRING_SOFT }}
              />
            ))}

            <g fill="var(--text-muted)" fontSize="11" fontFamily="var(--font-mono)" textAnchor="middle">
              <text x="56" y="176" textAnchor="start">Jul</text>
              <text x="204" y="176">Aug</text>
              <text x="352" y="176">Sep</text>
              <text x="500" y="176">Oct</text>
              <text x="648" y="176">Nov</text>
              <text x="795" y="176" textAnchor="end" fill="var(--brand-primary)" fontWeight="600">Dec</text>
            </g>
          </svg>
        </div>
      </div>
    </div>
  );
}

function CustomersContent() {
  const rows = [
    { initials: 'EL', name: 'Elena Rostova', company: 'Vanguard Labs', segment: 'Enterprise', value: '$14,820', status: 'Active' },
    { initials: 'MV', name: 'Marcus Vance', company: 'Meridian Ops', segment: 'Enterprise', value: '$9,450', status: 'Active' },
    { initials: 'PS', name: 'Priya Sundaram', company: 'Kestrel Cloud', segment: 'Small Business', value: '$6,240', status: 'Active' },
    { initials: 'DK', name: 'David Kim', company: 'Apex Retail', segment: 'Enterprise', value: '$18,900', status: 'Renewal' },
  ];

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div>
          <h3 className="font-display font-semibold text-sm text-foreground">Customer Directory</h3>
          <p className="text-xs text-muted-text">2,486 active accounts across 3 segments</p>
        </div>
        <Link to="/customers" className="text-xs font-semibold text-primary hover:underline">
          Open full CRM →
        </Link>
      </div>
      <div className="rounded-lg border border-border bg-surface-muted/60 divide-y divide-border">
        {rows.map((row) => (
          <div key={row.name} className="px-4 py-3 flex items-center justify-between gap-3 text-xs">
            <div className="flex items-center gap-3 min-w-0">
              <span className="w-8 h-8 rounded-full bg-surface-elevated border border-border flex items-center justify-center font-semibold text-[11px] text-primary shrink-0">
                {row.initials}
              </span>
              <div className="min-w-0">
                <p className="font-medium text-foreground truncate">{row.name} · {row.company}</p>
                <p className="text-muted-text truncate">{row.segment} · {row.status}</p>
              </div>
            </div>
            <span className="font-mono font-semibold text-primary tabular-nums shrink-0">{row.value}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

function OrdersContent() {
  const rows = [
    { id: '#ORD-8492', client: 'Northstar', status: 'Delivered', amount: '$1,480.00', tone: 'success' },
    { id: '#ORD-8491', client: 'Meridian Ops', status: 'Processing', amount: '$3,240.00', tone: 'warning' },
    { id: '#ORD-8490', client: 'Apex Retail', status: 'Delivered', amount: '$5,890.00', tone: 'success' },
    { id: '#ORD-8489', client: 'Vanguard Labs', status: 'Pending', amount: '$2,150.00', tone: 'info' },
  ];

  const badgeTone = {
    success: 'bg-success-container text-on-success-container',
    warning: 'bg-warning-container text-on-warning-container',
    info: 'bg-info-container text-on-info-container',
  };

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div>
          <h3 className="font-display font-semibold text-sm text-foreground">Order & Fulfillment Pipeline</h3>
          <p className="text-xs text-muted-text">2,846 orders processed · $284,650 volume</p>
        </div>
        <Link to="/orders" className="text-xs font-semibold text-primary hover:underline">
          Open Orders →
        </Link>
      </div>
      <div className="rounded-lg border border-border bg-surface-muted/60 divide-y divide-border">
        {rows.map((order) => (
          <div key={order.id} className="px-4 py-3 flex flex-wrap items-center justify-between gap-3 text-xs">
            <div className="flex items-center gap-3 min-w-0">
              <span className="font-mono font-medium text-foreground">{order.id}</span>
              <span className="text-muted-text truncate hidden sm:inline">{order.client}</span>
            </div>
            <div className="flex items-center gap-4 shrink-0">
              <span className={`px-2 py-0.5 rounded-full text-[11px] font-medium ${badgeTone[order.tone]}`}>
                {order.status}
              </span>
              <span className="font-mono font-semibold text-foreground tabular-nums w-20 text-right">
                {order.amount}
              </span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

function TasksContent() {
  const cols = [
    { label: 'High Priority', tone: 'bg-danger-container text-on-danger-container', title: 'Q4 Tax Prep', meta: 'Finance · Due Fri' },
    { label: 'In Review', tone: 'bg-warning-container text-on-warning-container', title: 'CRM Integration', meta: 'Ops · 2 subtasks' },
    { label: 'Completed', tone: 'bg-success-container text-on-success-container', title: 'Q3 Margin Audit', meta: 'Analytics · Done' },
  ];

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div>
          <h3 className="font-display font-semibold text-sm text-foreground">Tasks & Kanban Board</h3>
          <p className="text-xs text-muted-text">94.2% completion rate · 102 tasks done</p>
        </div>
        <Link to="/tasks" className="text-xs font-semibold text-primary hover:underline">
          Open Tasks →
        </Link>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
        {cols.map((card) => (
          <div key={card.title} className="rounded-lg border border-border bg-surface-muted/60 p-4 space-y-2.5">
            <span className={`inline-flex px-2 py-0.5 rounded-md text-[11px] font-medium ${card.tone}`}>
              {card.label}
            </span>
            <p className="font-display font-semibold text-sm text-foreground">{card.title}</p>
            <p className="text-xs text-muted-text">{card.meta}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

function AnalyticsContent() {
  const bars = [
    { label: 'Software', pct: 42, color: 'bg-primary' },
    { label: 'Consulting', pct: 28, color: 'bg-secondary' },
    { label: 'Managed Ops', pct: 19, color: 'bg-success' },
    { label: 'Training & Setup', pct: 11, color: 'bg-info' },
  ];

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div>
          <h3 className="font-display font-semibold text-sm text-foreground">Revenue Breakdown</h3>
          <p className="text-xs text-muted-text">Category contribution · Jul – Dec 2026</p>
        </div>
        <Link to="/analytics" className="text-xs font-semibold text-primary hover:underline">
          Open Analytics →
        </Link>
      </div>
      <div className="rounded-lg border border-border bg-surface-muted/60 p-4 sm:p-5 space-y-4">
        {bars.map((bar, idx) => (
          <div key={bar.label} className="space-y-1.5">
            <div className="flex items-center justify-between text-xs">
              <span className="font-medium text-foreground">{bar.label}</span>
              <span className="font-mono text-foreground tabular-nums">{bar.pct}%</span>
            </div>
            <div className="h-2 rounded-full bg-background overflow-hidden">
              <motion.div
                className={`h-full rounded-full ${bar.color}`}
                initial={{ width: 0 }}
                animate={{ width: `${bar.pct * 2}%` }}
                transition={{ duration: 0.55, delay: idx * 0.08, ease: EASE_OUT }}
              />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

function AssistantContent() {
  return (
    <div className="space-y-4">
      <div className="flex justify-end">
        <div className="rounded-lg border border-primary/40 bg-primary-container/50 px-4 py-2.5 text-xs font-medium text-on-primary-container max-w-sm">
          How is my business performing this month?
        </div>
      </div>
      <div className="flex items-start gap-3">
        <div className="w-8 h-8 rounded-lg bg-primary-container border border-primary/30 flex items-center justify-center shrink-0">
          <Sparkles className="w-4 h-4 text-primary" />
        </div>
        <div className="flex-1 rounded-lg border border-border bg-surface-muted/60 p-4 space-y-3">
          <p className="text-xs sm:text-sm text-foreground leading-relaxed">
            Revenue is up <span className="font-semibold text-success tabular-nums">+18.6%</span> this month, driven by Enterprise renewals and 24% faster order dispatch.
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div className="rounded-lg border border-border bg-background/70 p-3">
              <p className="text-[11px] text-muted-text">Total Revenue</p>
              <p className="font-display font-bold text-lg text-primary tabular-nums mt-0.5">$284,650</p>
            </div>
            <div className="rounded-lg border border-border bg-background/70 p-3">
              <p className="text-[11px] text-muted-text">New Customers</p>
              <p className="font-display font-bold text-lg text-foreground tabular-nums mt-0.5">184</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export function LandingPreview() {
  const [activeId, setActiveId] = useState('overview');
  const activeItem = RAIL_ITEMS.find((item) => item.id === activeId) || RAIL_ITEMS[0];

  return (
    <div className="rounded-2xl border border-border bg-sidebar shadow-2xl overflow-hidden text-left">
      <div className="px-4 py-3 border-b border-border bg-surface-muted/80 flex items-center justify-between gap-3">
        <div className="flex items-center gap-3 min-w-0">
          <div className="flex items-center gap-1.5 shrink-0" aria-hidden="true">
            <span className="w-2.5 h-2.5 rounded-full bg-danger/80" />
            <span className="w-2.5 h-2.5 rounded-full bg-warning/80" />
            <span className="w-2.5 h-2.5 rounded-full bg-success/80" />
          </div>
          <AnimatePresence mode="wait">
            <motion.span
              key={activeItem.path}
              initial={{ opacity: 0, y: 4 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -4 }}
              transition={{ duration: 0.16 }}
              className="font-mono text-[11px] sm:text-xs text-muted-text truncate"
            >
              {activeItem.path}
            </motion.span>
          </AnimatePresence>
        </div>

        <div className="hidden sm:flex items-center gap-2 shrink-0">
          <span className="px-2.5 py-0.5 rounded-full text-[11px] font-medium bg-primary-container text-on-primary-container border border-primary/30 whitespace-nowrap">
            AI Analyst Ready
          </span>
          <span className="px-2.5 py-0.5 rounded-full text-[11px] font-medium bg-success-container text-on-success-container border border-success/30 whitespace-nowrap">
            Live Sync
          </span>
        </div>
      </div>

      <div className="flex flex-col sm:flex-row">
        <div
          className="sm:w-14 shrink-0 border-b sm:border-b-0 sm:border-r border-border bg-sidebar flex sm:flex-col items-center gap-1.5 p-2 sm:py-3 overflow-x-auto"
          role="tablist"
          aria-label="Preview workspace modules"
        >
          {RAIL_ITEMS.map((item) => {
            const Icon = item.icon;
            const active = item.id === activeId;
            return (
              <button
                key={item.id}
                type="button"
                role="tab"
                aria-selected={active}
                aria-label={item.label}
                title={item.label}
                onClick={() => setActiveId(item.id)}
                className={`relative w-9 h-9 rounded-lg flex items-center justify-center shrink-0 transition-colors duration-150 cursor-pointer ${
                  active ? 'text-primary' : 'text-muted-text hover:text-foreground hover:bg-surface-muted'
                }`}
              >
                {active && (
                  <motion.span
                    layoutId="preview-rail-active"
                    transition={SPRING_SOFT}
                    className="absolute inset-0 rounded-lg bg-primary-container border border-primary/35"
                  />
                )}
                <Icon className="w-4 h-4 relative z-10" />
              </button>
            );
          })}
        </div>

        <div className="flex-1 min-w-0 p-4 sm:p-5 bg-background/50">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeId}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.2, ease: EASE_OUT }}
            >
              {activeId === 'overview' && <OverviewContent onAskAi={() => setActiveId('assistant')} />}
              {activeId === 'customers' && <CustomersContent />}
              {activeId === 'orders' && <OrdersContent />}
              {activeId === 'tasks' && <TasksContent />}
              {activeId === 'analytics' && <AnalyticsContent />}
              {activeId === 'assistant' && <AssistantContent />}
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}
