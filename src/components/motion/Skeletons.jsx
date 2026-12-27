import { motion } from 'framer-motion';
import { EASE_OUT } from './MotionPrimitives.jsx';

export function Skeleton({ className = '' }) {
  return <div aria-hidden="true" className={`skeleton rounded-md ${className}`} />;
}

function SkeletonWrapper({ children, label = 'Loading content' }) {
  return (
    <motion.div
      role="status"
      aria-live="polite"
      aria-label={label}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.2, ease: EASE_OUT }}
      className="space-y-5 sm:space-y-6"
    >
      {children}
      <span className="sr-only">{label}...</span>
    </motion.div>
  );
}

function HeaderSkeleton({ buttons = 2 }) {
  return (
    <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
      <div className="space-y-2.5 flex-1">
        <Skeleton className="h-7 w-48 sm:w-64 rounded-lg" />
        <Skeleton className="h-4 w-72 max-w-full" />
      </div>
      <div className="flex items-center gap-2 w-full sm:w-auto">
        {Array.from({ length: buttons }).map((_, i) => (
          <Skeleton key={i} className="h-9 flex-1 sm:flex-none sm:w-28 rounded-lg" />
        ))}
      </div>
    </div>
  );
}

function KpiGridSkeleton({ count = 4 }) {
  return (
    <div className="grid grid-cols-1 min-[420px]:grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
      {Array.from({ length: count }).map((_, i) => (
        <div key={i} className="rounded-xl border border-border bg-surface p-4 sm:p-5 space-y-3">
          <div className="flex items-center justify-between gap-2">
            <Skeleton className="h-3.5 w-24" />
            <Skeleton className="h-7 w-7 rounded-lg" />
          </div>
          <Skeleton className="h-7 w-28 rounded-md" />
          <Skeleton className="h-3 w-36 max-w-full" />
        </div>
      ))}
    </div>
  );
}

function TableCardSkeleton({ rows = 5 }) {
  return (
    <div className="rounded-xl border border-border bg-surface overflow-hidden">
      <div className="px-4 sm:px-5 py-3.5 border-b border-border flex items-center justify-between gap-3">
        <Skeleton className="h-4 w-36" />
        <Skeleton className="h-8 w-24 rounded-lg" />
      </div>
      <div className="divide-y divide-border">
        {Array.from({ length: rows }).map((_, i) => (
          <div key={i} className="px-4 sm:px-5 py-3.5 flex items-center justify-between gap-4">
            <div className="flex items-center gap-3 min-w-0 flex-1">
              <Skeleton className="w-8 h-8 rounded-full shrink-0" />
              <div className="space-y-1.5 flex-1 min-w-0">
                <Skeleton className="h-3.5 w-40 max-w-full" />
                <Skeleton className="h-3 w-28 max-w-[75%]" />
              </div>
            </div>
            <Skeleton className="h-5 w-16 rounded-full hidden sm:block shrink-0" />
            <Skeleton className="h-4 w-20 shrink-0" />
          </div>
        ))}
      </div>
    </div>
  );
}

export function AppBootSkeleton() {
  return (
    <div className="min-h-dvh bg-background flex" role="status" aria-label="Loading BusinessFlow AI">
      {/* Desktop sidebar skeleton */}
      <aside className="hidden lg:flex w-[240px] shrink-0 bg-sidebar border-r border-border flex-col p-4 space-y-6">
        <div className="flex items-center gap-2.5 px-1">
          <Skeleton className="w-8 h-8 rounded-lg shrink-0" />
          <Skeleton className="h-4 w-32" />
        </div>
        <div className="space-y-2">
          {Array.from({ length: 7 }).map((_, i) => (
            <div key={i} className="flex items-center gap-3 px-2 py-2">
              <Skeleton className="w-4 h-4 rounded shrink-0" />
              <Skeleton className="h-3.5 w-24" />
            </div>
          ))}
        </div>
        <div className="mt-auto pt-4 border-t border-border flex items-center gap-3">
          <Skeleton className="w-9 h-9 rounded-full shrink-0" />
          <div className="space-y-1.5 flex-1">
            <Skeleton className="h-3.5 w-24" />
            <Skeleton className="h-2.5 w-32" />
          </div>
        </div>
      </aside>

      {/* Main area skeleton */}
      <div className="flex-1 min-w-0 flex flex-col">
        <header className="h-14 sm:h-16 border-b border-border bg-background px-4 lg:px-6 flex items-center justify-between gap-4">
          <Skeleton className="h-4 w-36" />
          <div className="flex items-center gap-2">
            <Skeleton className="h-9 w-9 rounded-lg" />
            <Skeleton className="h-9 w-9 rounded-lg" />
            <Skeleton className="h-9 w-9 rounded-full hidden sm:block" />
          </div>
        </header>
        <main className="flex-1 p-4 lg:p-6 max-w-[1600px] w-full mx-auto">
          <OverviewSkeleton />
        </main>
      </div>
      <span className="sr-only">Loading BusinessFlow AI...</span>
    </div>
  );
}

export function OverviewSkeleton() {
  return (
    <SkeletonWrapper label="Loading overview dashboard">
      <HeaderSkeleton buttons={2} />
      <KpiGridSkeleton count={4} />
      <div className="grid grid-cols-1 xl:grid-cols-12 gap-4 sm:gap-5">
        <div className="xl:col-span-8 rounded-xl border border-border bg-surface p-5 space-y-4">
          <div className="flex items-center justify-between gap-2">
            <div className="space-y-2">
              <Skeleton className="h-4 w-40" />
              <Skeleton className="h-3 w-52 max-w-full" />
            </div>
            <Skeleton className="h-8 w-28 rounded-lg" />
          </div>
          <Skeleton className="h-[240px] w-full rounded-lg" />
        </div>
        <div className="xl:col-span-4 rounded-xl border border-border bg-surface p-5 space-y-4">
          <Skeleton className="h-4 w-36" />
          <div className="flex justify-center py-4">
            <Skeleton className="w-40 h-40 rounded-full" />
          </div>
          <div className="grid grid-cols-2 gap-3">
            <Skeleton className="h-8 w-full" />
            <Skeleton className="h-8 w-full" />
            <Skeleton className="h-8 w-full" />
            <Skeleton className="h-8 w-full" />
          </div>
        </div>
      </div>
      <TableCardSkeleton rows={4} />
    </SkeletonWrapper>
  );
}

export function CustomersSkeleton() {
  return (
    <SkeletonWrapper label="Loading customers">
      <HeaderSkeleton buttons={2} />
      <KpiGridSkeleton count={4} />
      <div className="flex flex-col sm:flex-row gap-3">
        <Skeleton className="h-10 flex-1 rounded-lg" />
        <Skeleton className="h-10 w-full sm:w-36 rounded-lg" />
        <Skeleton className="h-10 w-full sm:w-36 rounded-lg" />
      </div>
      <TableCardSkeleton rows={6} />
    </SkeletonWrapper>
  );
}

export function OrdersSkeleton() {
  return (
    <SkeletonWrapper label="Loading orders">
      <HeaderSkeleton buttons={2} />
      <KpiGridSkeleton count={4} />
      <div className="flex flex-col sm:flex-row gap-3">
        <Skeleton className="h-10 flex-1 rounded-lg" />
        <Skeleton className="h-10 w-full sm:w-36 rounded-lg" />
        <Skeleton className="h-10 w-full sm:w-36 rounded-lg" />
      </div>
      <TableCardSkeleton rows={6} />
    </SkeletonWrapper>
  );
}

export function TasksSkeleton() {
  return (
    <SkeletonWrapper label="Loading tasks">
      <HeaderSkeleton buttons={1} />
      <KpiGridSkeleton count={4} />
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
        {Array.from({ length: 4 }).map((_, col) => (
          <div key={col} className="rounded-xl border border-border bg-surface p-3.5 space-y-3">
            <div className="flex items-center justify-between">
              <Skeleton className="h-4 w-24" />
              <Skeleton className="h-5 w-7 rounded-full" />
            </div>
            {Array.from({ length: 2 }).map((__, card) => (
              <div key={card} className="rounded-lg border border-border bg-background/60 p-3.5 space-y-2.5">
                <Skeleton className="h-4 w-16 rounded" />
                <Skeleton className="h-4 w-full" />
                <Skeleton className="h-3 w-3/4" />
                <div className="flex items-center justify-between pt-1">
                  <Skeleton className="h-6 w-6 rounded-full" />
                  <Skeleton className="h-3 w-16" />
                </div>
              </div>
            ))}
          </div>
        ))}
      </div>
    </SkeletonWrapper>
  );
}

export function AnalyticsSkeleton() {
  return (
    <SkeletonWrapper label="Loading analytics">
      <HeaderSkeleton buttons={3} />
      <KpiGridSkeleton count={4} />
      <div className="grid grid-cols-1 xl:grid-cols-12 gap-4 sm:gap-5">
        <div className="xl:col-span-8 rounded-xl border border-border bg-surface p-5 space-y-4">
          <Skeleton className="h-5 w-44" />
          <Skeleton className="h-[260px] w-full rounded-lg" />
        </div>
        <div className="xl:col-span-4 rounded-xl border border-border bg-surface p-5 space-y-4">
          <Skeleton className="h-5 w-36" />
          <Skeleton className="h-[260px] w-full rounded-lg" />
        </div>
      </div>
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 sm:gap-5">
        <TableCardSkeleton rows={4} />
        <TableCardSkeleton rows={4} />
      </div>
    </SkeletonWrapper>
  );
}

export function AssistantSkeleton() {
  return (
    <SkeletonWrapper label="Loading AI assistant">
      <div className="h-[calc(100dvh-116px)] min-h-[480px] flex rounded-xl border border-border bg-surface overflow-hidden">
        <div className="hidden lg:flex w-72 border-r border-border bg-sidebar p-4 flex-col gap-3">
          <Skeleton className="h-10 w-full rounded-lg" />
          <Skeleton className="h-9 w-full rounded-lg" />
          <div className="space-y-2 mt-2">
            {Array.from({ length: 5 }).map((_, i) => (
              <Skeleton key={i} className="h-12 w-full rounded-lg" />
            ))}
          </div>
        </div>
        <div className="flex-1 p-5 flex flex-col justify-between gap-4">
          <div className="space-y-4">
            <Skeleton className="h-6 w-48" />
            <div className="flex justify-end">
              <Skeleton className="h-11 w-64 max-w-[80%] rounded-xl" />
            </div>
            <Skeleton className="h-28 w-4/5 max-w-xl rounded-xl" />
          </div>
          <Skeleton className="h-14 w-full rounded-xl" />
        </div>
      </div>
    </SkeletonWrapper>
  );
}

export function SettingsSkeleton() {
  return (
    <SkeletonWrapper label="Loading settings">
      <div className="space-y-2">
        <Skeleton className="h-7 w-32 rounded-lg" />
        <Skeleton className="h-4 w-80 max-w-full" />
      </div>
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
        <div className="hidden lg:block lg:col-span-3 space-y-2">
          {Array.from({ length: 6 }).map((_, i) => (
            <Skeleton key={i} className="h-10 w-full rounded-lg" />
          ))}
        </div>
        <div className="lg:col-span-9 rounded-xl border border-border bg-surface p-6 space-y-5">
          <Skeleton className="h-5 w-40" />
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <Skeleton className="h-10 w-full rounded-lg" />
            <Skeleton className="h-10 w-full rounded-lg" />
            <Skeleton className="h-10 w-full rounded-lg" />
            <Skeleton className="h-10 w-full rounded-lg" />
          </div>
          <Skeleton className="h-24 w-full rounded-lg" />
          <Skeleton className="h-10 w-36 rounded-lg" />
        </div>
      </div>
    </SkeletonWrapper>
  );
}
