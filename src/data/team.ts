import type { StaticImageData } from "next/image";

/**
 * To add a real portrait: drop the file in src/assets/team, import it here and
 * set `photo`. Until then the card shows a labelled placeholder.
 */
export const team: { id: "moussa" | "khadidja"; photo?: StaticImageData }[] = [{ id: "moussa" }, { id: "khadidja" }];
