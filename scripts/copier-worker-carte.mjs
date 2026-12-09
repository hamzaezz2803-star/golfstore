// Copie le worker de MapLibre dans public/ : Turbopack ne sait pas l'empaqueter lui-même.
// Lancé automatiquement après `npm install` (script postinstall).
import { copyFileSync, mkdirSync } from "node:fs";

mkdirSync("public/vendor", { recursive: true });
copyFileSync("node_modules/maplibre-gl/dist/maplibre-gl-worker.mjs", "public/vendor/maplibre-gl-worker.mjs");
