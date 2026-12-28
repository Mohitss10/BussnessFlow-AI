import { z } from 'zod';

export const workspaceContextSchema = z.object({
  totalRevenue: z.number().optional(),
  orderCount: z.number().optional(),
  customerCount: z.number().optional(),
  activeCustomers: z.number().optional(),
  leadCustomers: z.number().optional(),
  openTasks: z.number().optional(),
  overdueTasks: z.number().optional(),
  completedTasks: z.number().optional(),
  avgOrderValue: z.number().optional(),
  topCustomers: z.array(z.string()).max(10).optional(),
  recentOrdersSummary: z.string().max(2500).optional(),
  categoryBreakdown: z.string().max(1500).optional(),
  taskSummary: z.string().max(1500).optional(),
});

export const chatRequestSchema = z.object({
  message: z.string().trim().min(1, 'Message is required.').max(4000),
  history: z
    .array(
      z.object({
        role: z.enum(['user', 'assistant']),
        content: z.string().max(4000),
      }),
    )
    .max(16)
    .optional(),
  context: workspaceContextSchema.optional(),
});

export const insightsRequestSchema = z.object({
  context: workspaceContextSchema,
});
