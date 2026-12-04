/**
 * A small pill shaped label like "Work in progress" that sits next to a heading.
 * I give it the text with label="..." and the look comes from .status-tag in the css.
 */
function StatusTag({ label }: { label: string }) {
  return <span className="status-tag">{label}</span>;
}

export default StatusTag;
