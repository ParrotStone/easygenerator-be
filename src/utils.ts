// Utility function to safely format a value as a string for logging purposes
export function safeFormat(value: unknown): string {
  return typeof value === 'string' ? value : '';
}
