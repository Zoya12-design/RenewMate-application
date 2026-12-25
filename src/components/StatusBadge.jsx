import { statusMeta } from '../lib/documents'

export default function StatusBadge({ status }) {
  const meta = statusMeta(status)
  return <span className={`badge badge-${status}`}>{meta.label}</span>
}
