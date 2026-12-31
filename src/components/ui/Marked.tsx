/** A text with one part between two bars: that part stands on the orange block, like P0 in the headline. */
export function Marked({ text }: { text: string }) {
  const [before, marked, after] = text.split("|");
  return <>{before}<mark className="marked">{marked}</mark>{after}</>;
}

/** Only the part between the bars. */
export const marked = (text: string) => text.split("|")[1];
