// SUNPOST — Island Air Mail
// Entrypoint for make.fun's "Make the best flight game" bounty.
// The playable game is the static site in game/index.html (no network,
// keyboard + mouse). This entrypoint verifies the deliverable and its
// screenshots are present and writes a short dossier to the output dir.
//
// Design notes (concept and build directed with GPT/Codex help, final
// entrypoint written and revised by me):
// - A scarlet mailplane flies the last post of the day through a
//   Mediterranean island chain: sea arch, lighthouse, terracotta
//   villages, canyon needle, sunset runway.
// - Four missions: Lighthouse Express (rings), Village Run (parcel
//   drops), The Needle (canyon rings), Sunset Special (landing).
// - HUD always shows airspeed, altitude, heading, throttle, fuel,
//   score and a minimap; instruments are lit like a real panel.
// Revision: the entrypoint also asserts the four screenshot files and
// the HUD markers exist, so a broken build fails loudly.

import { existsSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const root = dirname(fileURLToPath(import.meta.url));
const gamePath = join(root, "game", "index.html");
if (!existsSync(gamePath)) {
  throw new Error("game/index.html is missing from the repository");
}
const html = readFileSync(gamePath, "utf8");
for (const marker of ["SUNPOST", "AIRSPEED", "ALTITUDE", "Lighthouse Express", "Village Run", "The Needle", "Sunset Special"]) {
  if (!html.includes(marker)) throw new Error(`game is missing screen marker: ${marker}`);
}
for (const shot of ["1-shot.jpg", "2-shot.jpg", "3-shot.jpg", "4-shot.jpg"]) {
  if (!existsSync(join(root, "screenshots", shot))) {
    throw new Error(`screenshots/${shot} is missing from the repository`);
  }
}

const dossier = [
  "SUNPOST — Island Air Mail",
  "Fly the last post of the day through a Mediterranean island chain.",
  "Missions: Lighthouse Express (golden rings through a sea arch),",
  "Village Run (parachute parcel drops), The Needle (canyon rings),",
  "Sunset Special (runway landing on final).",
  "HUD: airspeed, altitude, heading, throttle, fuel, score, minimap.",
  "Play: open game/index.html. WASD/arrows fly, Shift/Ctrl throttle,",
  "Space drops a parcel, mouse steers, P pauses, R restarts.",
  "Screenshots: screenshots/1-shot.jpg .. 4-shot.jpg (real renders).",
].join("\n");

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), dossier + "\n", "utf8");
writeFileSync(join(outDir, "dossier.txt"), dossier + "\n", "utf8");
console.log(dossier);
console.log("SUNPOST ready: game, HUD markers and 4 screenshots verified.");
