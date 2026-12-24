import { readFileSync } from "node:fs";
import { createRequire } from "node:module";

const require = createRequire(import.meta.url);

// Satori accepts WOFF. Read both weights once per build worker.
export const ogFonts = ([400, 700] as const).map(weight => ({
  name: "IBM Plex Mono",
  weight,
  style: "normal" as const,
  data: readFileSync(
    require.resolve(
      `@fontsource/ibm-plex-mono/files/ibm-plex-mono-latin-${weight}-normal.woff`
    )
  ),
}));
