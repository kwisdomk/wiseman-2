export function computeDrift(lastTouched: Date | string) {
  const now = new Date();
  const touchedDate = typeof lastTouched === 'string' ? new Date(lastTouched) : lastTouched;
  const diffDays =
    (now.getTime() - touchedDate.getTime()) / (1000 * 60 * 60 * 24);

  if (diffDays > 5) return "STALLED";
  if (diffDays > 2) return "AT_RISK";
  return "ACTIVE";
}
