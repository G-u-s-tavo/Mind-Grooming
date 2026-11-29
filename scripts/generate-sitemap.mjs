import { writeFile } from 'node:fs/promises';
const origin=(process.env.SITE_URL||'').replace(/\/$/,'');
if(!origin||!/^https:\/\//i.test(origin)){console.error('Defina SITE_URL com a URL HTTPS de produção. Ex.: SITE_URL=https://mindgrooming.com.br node scripts/generate-sitemap.mjs');process.exit(1);}
const pages=['/','/sobre.html','/recursos.html','/conhecimento.html','/guias.html','/glossario.html','/perguntas-frequentes.html','/contato.html','/privacidade.html','/termos.html','/acessibilidade.html'];
const xml=`<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${pages.map(path=>`  <url><loc>${origin}${path}</loc></url>`).join('\n')}\n</urlset>\n`;
await writeFile(new URL('../sitemap.xml',import.meta.url),xml,'utf8');
console.log(`sitemap.xml gerado para ${origin} (${pages.length} URLs públicas).`);
