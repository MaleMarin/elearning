/**
 * Markdown sencillo para lecciones: títulos, listas, citas, reglas, negrita y párrafos.
 * Estructura se analiza antes de escapar HTML para evitar XSS en el contenido.
 */
function escapeHtml(text: string): string {
  const map: Record<string, string> = {
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#039;",
  };
  return text.replace(/[&<>"']/g, (c) => map[c] ?? c);
}

function applyStrong(escapedPlain: string): string {
  return escapedPlain.replace(/\*\*([^*]+)\*\*/g, "<strong>$1</strong>");
}

function inlineFromRaw(line: string): string {
  return applyStrong(escapeHtml(line.trim()));
}

function blockToHtml(block: string): string {
  const trimmed = block.trim();
  if (!trimmed) return "";

  if (trimmed === "---") {
    return '<hr class="lesson-hr" />';
  }

  const lines = trimmed.split("\n").map((l) => l.trimEnd());

  const allBullets = lines.every((l) => l === "" || /^- /.test(l));
  const bulletLines = lines.filter((l) => l.length > 0);
  if (bulletLines.length > 0 && allBullets) {
    const items = bulletLines
      .filter((l) => l.startsWith("- "))
      .map((l) => `<li>${inlineFromRaw(l.slice(2))}</li>`)
      .join("");
    return `<ul class="lesson-ul">${items}</ul>`;
  }

  const allQuotes = lines.every((l) => l === "" || l.startsWith("> "));
  const quoteLines = lines.filter((l) => l.length > 0);
  if (quoteLines.length > 0 && allQuotes) {
    const inner = quoteLines
      .map((l) => inlineFromRaw(l.replace(/^>\s?/, "")))
      .join("<br />");
    return `<blockquote class="lesson-quote">${inner}</blockquote>`;
  }

  if (trimmed.startsWith("### ")) {
    const rest = trimmed.slice(4).replace(/\n/g, " ");
    return `<h3 class="lesson-h3">${inlineFromRaw(rest)}</h3>`;
  }

  if (trimmed.startsWith("## ")) {
    const rest = trimmed.slice(3).replace(/\n/g, " ");
    return `<h2 class="lesson-h2">${inlineFromRaw(rest)}</h2>`;
  }

  const withBreaks = trimmed
    .split("\n")
    .map((l) => inlineFromRaw(l))
    .join("<br />");
  return `<p class="lesson-p">${withBreaks}</p>`;
}

/** Convierte markdown pedagógico a HTML seguro. */
export function simpleMarkdownToHtml(md: string): string {
  if (!md || !md.trim()) return "";
  const blocks = md
    .split(/\n\n+/)
    .map((b) => b.trim())
    .filter(Boolean);
  return blocks.map(blockToHtml).join("");
}
