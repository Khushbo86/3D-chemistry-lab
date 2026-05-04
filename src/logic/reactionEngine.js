import { reactions } from "../data/reactions";

export function checkReaction(selectedChemicals) {
  return reactions.find(r =>
    r.reactants.sort().join() === selectedChemicals.sort().join()
  );
}