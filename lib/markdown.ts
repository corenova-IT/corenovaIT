import { esc } from "@/lib/site";

// Turns an article file (content/posts/*.md) into HTML. Supported, one block per
// blank-line-separated chunk: "## " and "### " headings, "- " and "1. " lists,
// "| a | b |" tables (second line is the |---| divider), and paragraphs.
// Inside text: **bold** and [link](https://... or /page).

const inline = (s: string) =>
  esc(s)
    .replace(/\*\*(.+?)\*\*/g, "<strong>$1</strong>")
    .replace(/\[([^\]]+)\]\((\/[^)\s]*|https:\/\/[^)\s]+)\)/g, (_, text: string, href: string) =>
      href.startsWith("/") ? `<a href="${href}">${text}</a>` : `<a href="${href}" target="_blank" rel="noopener">${text}</a>`
    );

const slug = (s: string) => s.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
const cells = (row: string) => row.replace(/^\||\|$/g, "").split("|").map((c) => inline(c.trim()));

function block(chunk: string): string {
  const lines = chunk.split("\n");
  if (chunk.startsWith("### ")) return `<h3>${inline(chunk.slice(4))}</h3>`;
  if (chunk.startsWith("## ")) return `<h2 id="${slug(chunk.slice(3))}">${inline(chunk.slice(3))}</h2>`;
  if (lines.every((l) => l.startsWith("- "))) return `<ul>${lines.map((l) => `<li>${inline(l.slice(2))}</li>`).join("")}</ul>`;
  if (lines.every((l) => /^\d+\. /.test(l))) return `<ol${/^1\./.test(chunk) ? "" : ` start="${parseInt(chunk)}"`}>${lines.map((l) => `<li>${inline(l.replace(/^\d+\. /, ""))}</li>`).join("")}</ol>`;
  if (lines[0].startsWith("|")) {
    const [top, , ...rows] = lines;
    return `<div class="table" tabindex="0" role="region" aria-label="Table"><table><thead><tr>${cells(top).map((c) => `<th scope="col">${c}</th>`).join("")}</tr></thead><tbody>${rows
      .map((r) => `<tr>${cells(r).map((c) => `<td>${c}</td>`).join("")}</tr>`)
      .join("")}</tbody></table></div>`;
  }
  return `<p>${inline(lines.join(" "))}</p>`;
}

const chunks = (md: string) => md.replace(/\r\n/g, "\n").trim().split(/\n{2,}/);

export const markdown = (md: string) => chunks(md).map(block).join("\n");

/** The "## " headings, for the list of contents */
export const contents = (md: string) =>
  chunks(md)
    .filter((c) => c.startsWith("## "))
    .map((c) => ({ id: slug(c.slice(3)), text: c.slice(3) }));

export const readingMinutes = (md: string) => Math.max(1, Math.round(md.split(/\s+/).length / 220));
