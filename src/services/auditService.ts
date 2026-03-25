export async function logAudit(data: {
  userId: string;
  action: string;
  entity: string;
}) {
  // prisma.audit_logs.create(...)
}