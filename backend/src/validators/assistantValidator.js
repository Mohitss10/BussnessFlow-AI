import { z } from 'zod';

const safeNum = z.preprocess(
  (v) => (v === null || v === undefined || v === '' || Number.isNaN(Number(v)) ? undefined : Number(v)),
  z.number().finite().optional(),
);

const safeStr = (maxLen) =>
  z.preprocess(
    (v) => (v === null || v === undefined ? undefined : String(v).slice(0, maxLen)),
    z.string().max(maxLen).optional(),
  );

export const workspaceContextSchema = z.object({
  totalRevenue: safeNum,
  orderCount: safeNum,
  customerCount: safeNum,
  activeCustomers: safeNum,
  leadCustomers: safeNum,
  openTasks: safeNum,
  overdueTasks: safeNum,
  completedTasks: safeNum,
  avgOrderValue: safeNum,
  topCustomers: z.preprocess(
    (v) => (Array.isArray(v) ? v.slice(0, 10).map((item) => String(item ?? '').slice(0, 200)) : undefined),
    z.array(z.string()).max(10).optional(),
  ),
  recentOrdersSummary: safeStr(2500),
  categoryBreakdown: safeStr(1500),
  taskSummary: safeStr(1500),
});

export const chatRequestSchema = z.object({
  message: z.string().trim().min(1, 'Message is required.').max(4000),
  history: z
    .array(
      z.object({
        role: z.enum(['user', 'assistant']),
        content: z.preprocess(
          (v) => String(v ?? '').slice(0, 4000),
          z.string().max(4000),
        ),
      }),
    )
    .max(16)
    .optional(),
  context: workspaceContextSchema.optional(),
});

export const insightsRequestSchema = z.object({
  context: workspaceContextSchema.optional(),
});
