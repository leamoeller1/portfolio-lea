/** Small pill label such as "Work in progress", shown next to a heading. */
function StatusTag({ label }: { label: string }) {
  return <span className="status-tag">{label}</span>;
}

export default StatusTag;
