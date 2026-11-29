import { local } from "./storage";

const DISMISSED = "rating-hint-dismissed";

/** The first-use hint under the study ratings: shown until the learner dismisses it,
 *  then never again in this browser. */
export const ratingHint = {
  shown: () => local.get(DISMISSED, "") !== "yes",
  dismiss: () => local.set(DISMISSED, "yes"),
};
