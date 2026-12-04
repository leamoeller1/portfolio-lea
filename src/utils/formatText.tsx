/**
 * Turns *text between asterisks* into italics.
 * I use it for titles inside my blog text, like "We went with *The Trip*",
 * so I can write plain text in the data files and still get italics on the page.
 */
export function withItalics(text: string) {
  // split cuts the text up at every *...* bit. because of the ( ) in the pattern,
  // the words that were between the stars are kept in the list too, and they always
  // end up in the odd spots (1, 3, 5...). so: odd spot = make it italic (<em>), even spot = leave it normal.
  // "We went with *The Trip* yay" -> ["We went with ", "The Trip", " yay"]
  return text.split(/\*([^*]+)\*/).map((part, index) =>
    index % 2 === 1 ? <em key={index}>{part}</em> : part
  );
}
