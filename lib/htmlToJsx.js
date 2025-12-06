import fs from "fs";
import path from "path";
import parse from "html-react-parser";

function extractBody(html) {
  const bodyMatch = html.match(/<body[^>]*>([\s\S]*?)<\/body>/i);
  return bodyMatch ? bodyMatch[1] : html;
}

function sanitize(html) {
  let out = html;
  // Extract inline <style> blocks so we can persist them for Next.js
  // and keep them available to client pages (background-images, keyframes, etc.)
  const styleMatches = Array.from(
    out.matchAll(/<style[^>]*>([\s\S]*?)<\/style>/gi)
  );
  if (styleMatches.length) {
    try {
      const collected = styleMatches.map((m) => m[1].trim()).join("\n\n");
      const target = require("path").join(
        process.cwd(),
        "styles",
        "index-inline.css"
      );
      require("fs").writeFileSync(
        target,
        "/* extracted from source index.html */\n" + collected,
        "utf8"
      );
    } catch (e) {
      // writing styles shouldn't block parsing; ignore failures but log to console
      try {
        console.warn("failed to write extracted styles", e);
      } catch (_) {}
    }
  }
  // Remove script tags and strip style blocks from the HTML body we will parse
  out = out.replace(/<script[\s\S]*?<\/script>/gi, "");
  out = out.replace(/<style[\s\S]*?<\/style>/gi, "");
  // Replace attribute names to React-friendly
  out = out.replace(/\bclass=/g, "className=");
  out = out.replace(/\bfor=/g, "htmlFor=");
  // Remove inline event handlers (onclick, onload, etc.)
  out = out.replace(/\son[a-z]+="[^"]*"/gi, "");
  return out;
}

export function loadAndParseHtml(absFilePath) {
  const file = fs.readFileSync(absFilePath, "utf8");
  const body = extractBody(file);
  const clean = sanitize(body);
  return parse(clean);
}

export function resolveSource(relative) {
  return path.resolve(process.cwd(), relative);
}
