// Baixa os banners dos patrocinadores e as capas das notícias do site original.
// Uso: node scripts/baixar-imagens.mjs   (Node 18 ou superior, sem dependências)
import { mkdir, writeFile } from 'node:fs/promises';

const ORIG = 'https://www.futebol.feira.br';
const H = { 'user-agent': 'Mozilla/5.0 (compatible; futebol-feira-repo)' };
const get = (u) => fetch(u, { headers: H });
const text = async (u) => { const r = await get(u); return r.ok ? r.text() : ''; };

async function save(url, dir, name) {
  try {
    const r = await get(url);
    if (!r.ok) return false;
    const ext = (new URL(url).pathname.match(/\.(\w+)$/) || [, 'jpg'])[1].toLowerCase();
    await mkdir(dir, { recursive: true });
    await writeFile(`${dir}/${name}.${ext}`, Buffer.from(await r.arrayBuffer()));
    return true;
  } catch { return false; }
}
const og = (h) => {
  const m = h.match(/<meta[^>]+property=["']og:image["'][^>]+content=["']([^"']+)/i) ||
            h.match(/<meta[^>]+content=["']([^"']+)["'][^>]+property=["']og:image/i);
  return m && new URL(m[1], ORIG).href;
};
const imgs = (h) => [...h.matchAll(/(?:src|href)=["']([^"']*uploads\/images\/\d{4}\/\d{2}\/[^"']+)/gi)]
  .map((m) => new URL(m[1], ORIG).href)
  .filter((u) => !/logo-tema|btn-whatsapp|social-image/.test(u));

const home = await text(ORIG + '/');
const lista = await text(ORIG + '/noticias');
const unique = (a) => [...new Set(a)];

// Banners dos patrocinadores
const parceiros = unique([...(home + lista).matchAll(/\/parceiro\/([a-z0-9-]+)/g)].map((m) => m[1]));
for (const slug of parceiros) {
  const page = await text(`${ORIG}/parceiro/${slug}`);
  const url = imgs(page).find((u) => u.includes(slug.split('-')[0])) || imgs(page)[0] || og(page);
  const ok = url && await save(url, 'assets/img/parceiros', slug);
  console.log(ok ? 'ok   ' : 'falha', 'parceiro', slug);
}

// Capas das notícias
const slugs = unique([...(home + lista).matchAll(/\/noticia\/([a-z0-9-]+)/g)].map((m) => m[1]));
for (const slug of slugs) {
  const url = og(await text(`${ORIG}/noticia/${slug}`));
  const ok = url && await save(url, 'assets/img/noticias', slug);
  console.log(ok ? 'ok   ' : 'falha', 'noticia', slug);
}
console.log('\nPronto. Confira as pastas assets/img/parceiros e assets/img/noticias.');
