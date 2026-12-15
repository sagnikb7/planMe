import { IDEA_STATUS_LABELS } from '@/lib/constants';

export function StatusBadge({ status }) {
  return (
    <span className="status-badge" data-status={status}>
      <span className="status-badge-dot" aria-hidden="true" />
      {IDEA_STATUS_LABELS[status] ?? status}
    </span>
  );
}
