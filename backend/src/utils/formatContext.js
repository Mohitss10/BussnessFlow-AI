export function formatWorkspaceContext(ctx) {
  if (!ctx) return 'No workspace metrics were provided.';
  return [
    `Total Revenue: $${(ctx.totalRevenue ?? 0).toLocaleString()}`,
    `Orders: ${ctx.orderCount ?? 0} (Avg Order Value: $${(ctx.avgOrderValue ?? 0).toFixed(2)})`,
    `Customers: ${ctx.customerCount ?? 0} total (${ctx.activeCustomers ?? 0} active, ${ctx.leadCustomers ?? 0} leads)`,
    `Tasks: ${ctx.openTasks ?? 0} open, ${ctx.overdueTasks ?? 0} high/urgent, ${ctx.completedTasks ?? 0} completed`,
    ctx.topCustomers?.length ? `Top Customers: ${ctx.topCustomers.join(', ')}` : '',
    ctx.categoryBreakdown ? `Revenue by Category: ${ctx.categoryBreakdown}` : '',
    ctx.recentOrdersSummary ? `Recent Orders: ${ctx.recentOrdersSummary}` : '',
    ctx.taskSummary ? `Task Snapshot: ${ctx.taskSummary}` : '',
  ]
    .filter(Boolean)
    .join('\n');
}
