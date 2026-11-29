import { readdir, readFile, access } from 'node:fs/promises';
import { spawnSync } from 'node:child_process';
import { extname, join, resolve, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = resolve(fileURLToPath(new URL('../', import.meta.url)));
const errors = [];
const jsFiles = ['site.js', 'sw.js', 'src/app.js', 'src/db.js', 'src/utils.js', 'scripts/dev-server.mjs', 'scripts/generate-sitemap.mjs', 'scripts/check-project.mjs'];
for (const file of jsFiles) {
  const result = spawnSync(process.execPath, ['--check', join(root, file)], { encoding: 'utf8' });
  if (result.status !== 0) errors.push(`${file}: ${result.stderr || result.stdout}`);
}

async function walk(dir) {
  const out = [];
  for (const entry of await readdir(dir, { withFileTypes: true })) {
    const full = join(dir, entry.name);
    if (entry.isDirectory()) out.push(...await walk(full));
    else out.push(full);
  }
  return out;
}
const files = await walk(root);
const htmlFiles = files.filter(file => extname(file) === '.html');
for (const file of htmlFiles) {
  const html = await readFile(file, 'utf8');
  const attrs = [...html.matchAll(/\b(?:href|src)\s*=\s*["']([^"']+)["']/gi)].map(match => match[1]);
  for (const raw of attrs) {
    if (/^(?:https?:|mailto:|tel:|data:|javascript:|#)/i.test(raw)) continue;
    const clean = decodeURIComponent(raw.split(/[?#]/, 1)[0]);
    if (!clean) continue;
    let target = resolve(dirname(file), clean);
    if (raw.endsWith('/') || (await exists(target) && (await isDirectory(target)))) target = join(target, 'index.html');
    if (!(await exists(target))) errors.push(`${file.replace(root + '/', '')}: referência local ausente: ${raw}`);
  }
}
async function exists(path) { try { await access(path); return true; } catch { return false; } }
async function isDirectory(path) { try { return (await import('node:fs/promises')).stat(path).then(s => s.isDirectory()); } catch { return false; } }


const appHtml = await readFile(join(root, 'app/index.html'), 'utf8');
const appJs = await readFile(join(root, 'src/app.js'), 'utf8');
const appCss = await readFile(join(root, 'app/app.css'), 'utf8');
const serviceWorker = await readFile(join(root, 'sw.js'), 'utf8');
const actionMarkup = `${appHtml}\n${appJs}`;
const actionNames = new Set([...actionMarkup.matchAll(/data-action=[\"']([a-z0-9-]+)/g)].map(match => match[1]));
const actionStart = appJs.indexOf('async function handleAction');
const actionEnd = appJs.indexOf('function sentenceFromMaterial', actionStart);
const actionBody = actionStart >= 0 && actionEnd > actionStart ? appJs.slice(actionStart, actionEnd) : '';
const actionCases = new Set([...actionBody.matchAll(/case'([^']+)'/g)].map(match => match[1]));
for (const action of actionNames) if (!actionCases.has(action)) errors.push(`Ação sem handler: ${action}`);
const formNames = new Set([...actionMarkup.matchAll(/data-form=[\"']([a-z0-9-]+)/g)].map(match => match[1]));
const formHandlers = new Set([...appJs.matchAll(/if\(type==='([^']+)'\)/g)].map(match => match[1]));
for (const form of formNames) if (!formHandlers.has(form)) errors.push(`Formulário sem handler: ${form}`);
const requiredRoutes = ['dashboard', 'learning', 'research', 'library', 'extractor', 'planner', 'memory', 'analytics', 'settings', 'help'];
for (const route of requiredRoutes) {
  if (!appHtml.includes(`data-route="${route}"`)) errors.push(`app/index.html: rota ausente no menu: ${route}`);
  if (!appJs.includes(`case'${route}'`)) errors.push(`src/app.js: renderização ausente para a rota: ${route}`);
}
for (const [label, condition] of [
  ['menu mobile com aria-controls e aria-expanded', /data-action="toggle-sidebar"[^>]*aria-controls="sidebar"[^>]*aria-expanded="false"/.test(appHtml)],
  ['botão explícito de fechar menu', /data-action="close-sidebar"/.test(appHtml)],
  ['camada externa de fechamento do menu', /class="sidebar-backdrop"[^>]*data-action="close-sidebar"/.test(appHtml)],
  ['marca direciona à visão geral da aplicação', /class="app-brand"[^>]*href="#\/dashboard"[^>]*data-route="dashboard"/.test(appHtml)],
  ['link independente para o site institucional', /class="back-site" href="\.\.\/"/.test(appHtml)],
  ['cliques nas rotas interceptados e enviados ao roteador', /event\.target\.closest\('a\[data-route\]'\)/.test(appJs) && /event\.preventDefault\(\);navigate\(routeLink\.dataset\.route\)/.test(appJs)],
  ['fechamento do drawer pelo controle e pelo backdrop', /case'close-sidebar':closeSidebar\(true\)/.test(appJs) && /case'toggle-sidebar':sidebar\.classList\.contains\('open'\)\?closeSidebar\(true\):openSidebar\(\)/.test(appJs)],
  ['estado visual e semântico do botão de menu sincronizados', /setAttribute\('aria-expanded','true'\)/.test(appJs) && /setAttribute\('aria-expanded','false'\)/.test(appJs)],
  ['estado atual da navegação exposto com aria-current', /setAttribute\('aria-current','page'\)/.test(appJs)],
  ['grupos de navegação identificados para leitores de tela', /aria-label="Módulos de estudo"/.test(appHtml) && /aria-label="Preferências e ajuda"/.test(appHtml)],
  ['botões de ação não submetem formulários acidentalmente', /button\.tagName==='BUTTON'&&!button\.hasAttribute\('type'\)\)button\.type='button'/.test(appJs)],
  ['cache PWA atualizado para esta revisão', /mind-grooming-shell-v4/.test(serviceWorker)],
  ['rolagem de fundo bloqueada enquanto o drawer está aberto', /body\.classList\.add\('sidebar-open'\)/.test(appJs) && /body\.sidebar-open\{overflow:hidden\}/.test(appCss)],
  ['renderizações antigas impedidas de substituir a rota atual', /version!==app\.viewVersion/.test(appJs)],
  ['estado inerte e aria-hidden do menu recolhido', /sidebar\.inert=hidden/.test(appJs) && /setAttribute\('aria-hidden','true'\)/.test(appJs)],
  ['fechamento por Escape e contenção de foco', /event\.key==='Escape'&&sidebar\.classList\.contains\('open'\)/.test(appJs) && /event\.key==='Tab'&&sidebar\.classList\.contains\('open'\)/.test(appJs)],
  ['ponto de quebra responsivo do drawer', /@media\(max-width:850px\)/.test(appCss)],
  ['estilos de foco visível', /:focus-visible/.test(appCss)],
  ['alvos de toque adequados no menu', /primary-nav a,\.sidebar-bottom>a,\.sidebar-preferences>a\{min-height:48px/.test(appCss)],
]) {
  if (!condition) errors.push(`Acessibilidade/navegação: ${label} não configurado.`);
}

if (errors.length) {
  console.error(`Verificação falhou (${errors.length} problema(s)):`);
  for (const error of errors) console.error(`- ${error}`);
  process.exit(1);
}
console.log(`Verificação concluída: ${jsFiles.length} arquivos JavaScript; ${htmlFiles.length} páginas HTML; ${actionNames.size} ações; ${formNames.size} formulários; links locais, rotas e acessibilidade estrutural aprovados.`);
