/**
 * Turns *text between asterisks* into italics.
 * Used for titles inside blog text, e.g. "We went with *The Trip*".
 */
export function withItalics(text: string) {
  return text.split(/\*([^*]+)\*/).map((part, index) =>
    index % 2 === 1 ? <em key={index}>{part}</em> : part
  );
}
