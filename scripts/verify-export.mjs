// SPEC 8.1: `pnpm build` (output: 'export') debe generar los archivos que CloudFront/S3 sirven.
// Uso: node scripts/verify-export.mjs [directorio]  (por defecto ./out)
import { existsSync, readdirSync, statSync } from "node:fs";
import { join } from "node:path";

const out = process.argv[2] ?? "out";
const required = ["index.html", "404.html", "robots.txt", "sitemap.xml"];
const problems = [];

if (!existsSync(out) || !statSync(out).isDirectory()) {
  console.error(`No existe el directorio de export: ${out} (ejecuta "pnpm build" con output: 'export').`);
  process.exit(1);
}

for (const f of required) {
  if (!existsSync(join(out, f))) problems.push(`falta ${f}`);
}

// La imagen Open Graph puede salir sin extensión (el deploy fija su content-type a image/png).
if (!readdirSync(out).some((n) => n.startsWith("opengraph-image"))) {
  problems.push("falta opengraph-image*");
}

if (!existsSync(join(out, "_next", "static"))) {
  problems.push("falta _next/static (assets con cache inmutable)");
}

if (problems.length > 0) {
  console.error(`Export incompleto en ${out}:\n - ${problems.join("\n - ")}`);
  process.exit(1);
}

console.log(`Export OK en ${out}: ${required.join(", ")}, opengraph-image*, _next/static`);
