/** The words on a card row's two rewrite controls, so neither is an icon alone,
 *  and the progress state while the card's sentence is being rewritten. */
export function rewriteControls(marked: boolean, writing: boolean) {
  return {
    later: marked ? "Marked to rewrite" : "Rewrite later",
    now: writing ? "Writing…" : "Rewrite now",
    writing,
  };
}
