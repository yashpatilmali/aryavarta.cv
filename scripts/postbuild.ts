/**
 * Runs after `react-router build`.
 * Copies the SPA fallback to 404.html, which Netlify, Vercel and most static hosts
 * serve automatically (with a 404 status) for addresses that don't exist.
 */
import { copyFile } from "node:fs/promises";
import path from "node:path";

const client = path.resolve(import.meta.dirname, "..", "build", "client");
await copyFile(path.join(client, "__spa-fallback.html"), path.join(client, "404.html"));
console.log("Postbuild: wrote build/client/404.html");
