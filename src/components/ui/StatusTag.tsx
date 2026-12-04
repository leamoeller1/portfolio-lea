/**
 * A SMALL PILL SHAPED LABEL LIKE "WORK IN PROGRESS" THAT SITS NEXT TO A HEADING.
 * I GIVE IT THE TEXT WITH LABEL="..." AND THE LOOK COMES FROM .STATUS-TAG IN THE CSS.
 */
function StatusTag({ label }: { label: string }) {
  return <span className="status-tag">{label}</span>;
}

export default StatusTag;
