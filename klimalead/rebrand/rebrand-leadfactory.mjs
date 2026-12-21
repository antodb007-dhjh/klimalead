#!/usr/bin/env node
// Rebrand de l'interface LeadFactory OS (full-app) au nom de ton agence.
// Remplace uniquement les textes visibles « LeadFactory » / « Lead Factory » dans full-app/src,
// sans toucher aux identifiants de code, variables d'environnement, chemins, licences ni notices.
// Change aussi la couleur d'accent principale (lf-blue) si --color est donné.
//
//   node rebrand-leadfactory.mjs --project /chemin/klimalead-os [--name Klimalead] [--color "#FF5A1F"] [--dry-run]
//
// Ensuite, dans le projet : npm run app:typecheck && npm run app:test, puis redémarrer (npm run factory).
import { promises as fs } from 'node:fs';
import path from 'node:path';

const args = process.argv.slice(2);
const opt = (k, d) => { const i = args.indexOf(k); return i >= 0 ? args[i + 1] : d; };
const project = opt('--project');
const name = opt('--name', 'Klimalead');
const color = opt('--color', '#FF5A1F');
const dry = args.includes('--dry-run');
if (!project) { console.error('Usage : node rebrand-leadfactory.mjs --project /chemin/de/ton-installation [--name Klimalead] [--color "#FF5A1F"] [--dry-run]'); process.exit(1); }
if (!/^[\p{L}\p{N} .&'-]{2,40}$/u.test(name)) throw new Error('Nom invalide (2 à 40 caractères, lettres, chiffres, espaces).');
if (color && !/^#[0-9a-fA-F]{6}$/.test(color)) throw new Error('Couleur attendue au format #RRGGBB.');

const app = path.resolve(project, 'full-app');
const src = path.join(app, 'src');
await fs.access(src).catch(() => { throw new Error(`Dossier introuvable : ${src}. Donne le dossier racine de ton installation LeadFactory OS.`); });

// « Lead Factory » (avec espace) n'est jamais un identifiant.
// « LeadFactory » seul (pas collé à une lettre, un chiffre, _ , / , . ou -) : texte visible, prompts, e-mails.
const RX = [/Lead Factory/g, /(?<![\w./-])LeadFactory(?![\w-])/g];
const SKIP_LINE = /^\s*(import\s|export\s+\*|\/\/)|from\s+['"]|require\(/;

async function walk(dir) {
  const out = [];
  for (const e of await fs.readdir(dir, { withFileTypes: true })) {
    const p = path.join(dir, e.name);
    if (e.isSymbolicLink()) continue;
    if (e.isDirectory()) out.push(...await walk(p));
    else if (/\.(tsx?|jsx?|css)$/.test(e.name)) out.push(p);
  }
  return out;
}

let files = 0, hits = 0;
for (const file of await walk(src)) {
  const text = await fs.readFile(file, 'utf8');
  let count = 0;
  const next = text.split('\n').map(line => {
    if (SKIP_LINE.test(line)) return line;
    let l = line;
    for (const rx of RX) l = l.replace(rx, () => { count++; return name; });
    return l;
  }).join('\n');
  if (count) {
    files++; hits += count;
    console.log(`${dry ? '[simulation] ' : ''}${path.relative(project, file)} : ${count}`);
    if (!dry) await fs.writeFile(file, next);
  }
}

if (color) {
  const tw = path.join(app, 'tailwind.config.ts');
  const t = await fs.readFile(tw, 'utf8');
  const n = t.replace(/("lf-blue":\s*")#[0-9a-fA-F]{6}(")/, `$1${color}$2`);
  if (n !== t) { console.log(`${dry ? '[simulation] ' : ''}full-app/tailwind.config.ts : lf-blue → ${color}`); if (!dry) await fs.writeFile(tw, n); }
}

console.log(`\n${hits} remplacement(s) dans ${files} fichier(s)${dry ? ' (simulation, rien écrit)' : ''}.`);
if (!dry) console.log('Ensuite : npm run app:typecheck && npm run app:test, puis npm run factory pour reconstruire et rouvrir.');
