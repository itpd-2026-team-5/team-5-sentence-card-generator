/** What the reader shows after a generation, so a learner can find the new cards:
 *  the deck that received them, a link that opens it, and a link that studies only it. */
export function generationResult(
  deck: { id: number; name: string },
  count: number,
) {
  return {
    deckName: deck.name,
    count,
    deckHref: `#/deck/${deck.id}`,
    studyHref: `#/study?decks=${deck.id}`,
  };
}
