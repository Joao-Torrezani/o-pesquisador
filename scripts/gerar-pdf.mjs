// Uso: node gerar-pdf.mjs "<entrada.md>" "<saida.pdf>"
import { readFileSync, writeFileSync, existsSync, mkdtempSync } from "node:fs";
import { execFileSync } from "node:child_process";
import { join, resolve, dirname } from "node:path";
import { tmpdir } from "node:os";
import { pathToFileURL } from "node:url";
import { marked } from "marked";

const [, , entrada, saidaArg] = process.argv;
if (!entrada) {
  console.error('Uso: node gerar-pdf.mjs "<entrada.md>" ["<saida.pdf>"]');
  process.exit(1);
}
const mdPath = resolve(entrada);
const pdfPath = resolve(saidaArg || mdPath.replace(/\.md$/i, ".pdf"));
let md = readFileSync(mdPath, "utf8").replace(/^\uFEFF/, "");

const esc = (s) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
const slug = (s) =>
  s.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "")
    .replace(/<[^>]+>/g, "").replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");

// Capa: primeiro "# Título" + linhas "**Campo:** valor" logo abaixo
let titulo = "Pesquisa de mercado";
const meta = [];
const linhas = md.split(/\r?\n/);
const iTitulo = linhas.findIndex((l) => /^#\s+/.test(l));
if (iTitulo >= 0) {
  titulo = linhas[iTitulo].replace(/^#\s+/, "").trim();
  let j = iTitulo + 1;
  while (j < linhas.length && (linhas[j].trim() === "" || /^\*\*[^*]+:\*\*/.test(linhas[j].trim()))) {
    const m = linhas[j].trim().match(/^\*\*([^*]+):\*\*\s*(.*)$/);
    if (m) meta.push([m[1], m[2]]);
    j++;
  }
  linhas.splice(iTitulo, j - iTitulo);
  md = linhas.join("\n");
}

// Sumário a partir dos "##"
const toc = [];
const usados = new Map();
const renderer = new marked.Renderer();
renderer.heading = function ({ tokens, depth, text }) {
  const html = this.parser.parseInline(tokens);
  let id = slug(text) || "secao";
  const n = usados.get(id) || 0;
  usados.set(id, n + 1);
  if (n) id += "-" + n;
  if (depth === 2) toc.push({ id, html });
  return `<h${depth} id="${id}">${html}</h${depth}>\n`;
};
renderer.link = function ({ href, title, tokens }) {
  const t = this.parser.parseInline(tokens);
  return `<a href="${href}"${title ? ` title="${esc(title)}"` : ""}>${t}</a>`;
};
marked.use({ renderer, gfm: true, breaks: false });

let corpo = marked.parse(md);

// Destaque de Fato / Interpretação / Dedução / Estimativa
corpo = corpo
  .replace(/<p><strong>Fato:<\/strong>/g, '<p class="tag fato"><strong>Fato:</strong>')
  .replace(/<p><strong>(Interpretação|Dedução|Estimativa):<\/strong>/g, '<p class="tag interp"><strong>$1:</strong>')
  .replace(/<p><strong>Nota do padrão:<\/strong>/g, '<p class="tag nota"><strong>Nota do padrão:</strong>');

// Tabelas largas ganham classe para fonte menor
corpo = corpo.replace(/<table>([\s\S]*?)<\/table>/g, (m, inner) => {
  const head = inner.match(/<thead>[\s\S]*?<\/thead>/);
  const cols = head ? (head[0].match(/<th/g) || []).length : 0;
  return `<div class="tabela"><table class="${cols >= 5 ? "larga" : ""}">${inner}</table></div>`;
});

const dataHoje = new Date().toLocaleDateString("pt-BR", { day: "2-digit", month: "long", year: "numeric" });
const metaHtml = meta.map(([k, v]) => `<div class="meta-item"><span>${esc(k)}</span>${marked.parseInline(v)}</div>`).join("");
const tocHtml = toc.map((t) => `<li><a href="#${t.id}">${t.html}</a></li>`).join("");

const html = `<!doctype html>
<html lang="pt-BR"><head><meta charset="utf-8"><title>${esc(titulo)}</title>
<style>
@page { size: A4; margin: 18mm 16mm 20mm 16mm; }
@page :first { margin: 0; }
:root { --cor: #4b2bd6; --cor2: #f2efff; --texto: #1f2330; --suave: #6b7183; --borda: #e4e6ee; }
* { box-sizing: border-box; }
html { -webkit-print-color-adjust: exact; print-color-adjust: exact; }
body { font-family: "Segoe UI", "Inter", Arial, sans-serif; color: var(--texto); font-size: 10.5pt; line-height: 1.55; margin: 0; }
a { color: var(--cor); text-decoration: none; word-break: break-word; }
.capa { height: 297mm; padding: 38mm 22mm; background: linear-gradient(160deg, #2a1b7a 0%, #4b2bd6 55%, #8f6bff 100%); color: #fff; display: flex; flex-direction: column; page-break-after: always; }
.capa .selo { font-size: 10pt; letter-spacing: .25em; text-transform: uppercase; opacity: .8; }
.capa h1 { font-size: 34pt; line-height: 1.1; margin: 14mm 0 10mm; font-weight: 700; border: 0; color: #fff; }
.capa .meta { margin-top: auto; display: grid; gap: 4mm; }
.capa .meta-item { background: rgba(255,255,255,.12); border-radius: 3mm; padding: 3mm 4mm; font-size: 10.5pt; }
.capa .meta-item span { display: block; font-size: 8pt; text-transform: uppercase; letter-spacing: .12em; opacity: .75; margin-bottom: 1mm; }
.capa .meta-item a { color: #fff; }
.capa .rodape { margin-top: 10mm; font-size: 9pt; opacity: .75; }
.sumario { page-break-after: always; }
.sumario h2 { margin-top: 0; }
.sumario ol { padding-left: 6mm; font-size: 12pt; line-height: 2; }
.sumario a { color: var(--texto); }
h1, h2, h3, h4 { line-height: 1.25; color: #14172a; }
h2 { font-size: 18pt; color: var(--cor); border-bottom: 2px solid var(--cor); padding-bottom: 2mm; margin: 0 0 5mm; page-break-before: always; page-break-after: avoid; }
.sumario + h2, .conteudo > h2:first-child { page-break-before: auto; }
h3 { font-size: 13pt; margin: 7mm 0 3mm; page-break-after: avoid; }
h4 { font-size: 11pt; margin: 5mm 0 2mm; color: var(--cor); page-break-after: avoid; }
p { margin: 0 0 3mm; }
ul, ol { margin: 0 0 3mm; padding-left: 6mm; }
li { margin-bottom: 1.6mm; }
blockquote { margin: 3mm 0; padding: 3mm 4mm; background: var(--cor2); border-left: 3px solid var(--cor); border-radius: 0 2mm 2mm 0; page-break-inside: avoid; }
blockquote p:last-child { margin-bottom: 0; }
.tag { padding: 2mm 3mm; border-radius: 2mm; page-break-inside: avoid; }
.tag.fato { background: #e8f7ee; border-left: 3px solid #1f9d55; }
.tag.interp { background: #fff6e0; border-left: 3px solid #d99a00; }
.tag.nota { background: #f4f5f9; border-left: 3px solid var(--suave); font-size: 10pt; }
.tabela { margin: 3mm 0 5mm; }
table { width: 100%; border-collapse: collapse; font-size: 9.5pt; page-break-inside: auto; }
table.larga { font-size: 8.2pt; table-layout: fixed; }
th { background: var(--cor); color: #fff; text-align: left; padding: 2mm 2.4mm; font-weight: 600; vertical-align: bottom; }
td { padding: 2mm 2.4mm; border-bottom: 1px solid var(--borda); vertical-align: top; }
tr { page-break-inside: avoid; }
tbody tr:nth-child(even) td { background: #fafafe; }
thead { display: table-header-group; }
code { background: #f1f2f6; padding: .2mm 1mm; border-radius: 1mm; font-size: 9pt; }
pre { background: #f1f2f6; padding: 3mm; border-radius: 2mm; white-space: pre-wrap; font-size: 9pt; }
hr { border: 0; border-top: 1px solid var(--borda); margin: 5mm 0; }
strong { color: #14172a; }
</style></head>
<body>
<section class="capa">
  <div class="selo">O Pesquisador</div>
  <h1>${esc(titulo)}</h1>
  <div class="meta">${metaHtml}</div>
  <div class="rodape">Gerado em ${dataHoje}</div>
</section>
${toc.length ? `<section class="sumario"><h2>Sumário</h2><ol>${tocHtml}</ol></section>` : ""}
<main class="conteudo">${corpo}</main>
</body></html>`;

const tmp = mkdtempSync(join(tmpdir(), "o-pesquisador-"));
const htmlPath = join(tmp, "relatorio.html");
writeFileSync(htmlPath, html, "utf8");

const candidatos = [
  process.env.CHROME_PATH,
  "C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe",
  "C:\\Program Files\\Microsoft\\Edge\\Application\\msedge.exe",
  "C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe",
  "C:\\Program Files (x86)\\Google\\Chrome\\Application\\chrome.exe",
].filter(Boolean);
const navegador = candidatos.find((p) => existsSync(p));
if (!navegador) {
  console.error("Edge ou Chrome não encontrado. Defina CHROME_PATH. HTML salvo em: " + htmlPath);
  process.exit(2);
}

execFileSync(navegador, [
  "--headless=new",
  "--disable-gpu",
  "--no-first-run",
  "--no-pdf-header-footer",
  `--user-data-dir=${join(tmp, "perfil")}`,
  `--print-to-pdf=${pdfPath}`,
  pathToFileURL(htmlPath).href,
], { stdio: "ignore", timeout: 120000 });

if (!existsSync(pdfPath)) {
  console.error("Falha ao gerar o PDF.");
  process.exit(3);
}
console.log("PDF gerado: " + pdfPath);
