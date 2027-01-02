import { facts, type Passage } from "./facts";
import pages from "./pages.json";
import { createSearch } from "./search";

/** Everything the chat assistant knows. Nothing outside this list is ever given to it. */
export const passages: Passage[] = [...facts, ...pages];

const byId = new Map(passages.map((passage) => [passage.id, passage]));
export const passageById = (id: string) => byId.get(id);

export const searchKnowledge = createSearch(passages);
