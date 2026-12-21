# Klimalead : démarrage rapide

Tout ce qui est propre à Klimalead est ici. Le reste du dépôt est le kit LeadFactory (v0.3, cockpit léger).

| Fichier | À quoi il sert |
|---|---|
| [PLAN-10K.md](PLAN-10K.md) | **Le plan pour atteindre 10 000 € par mois** |
| [OFFRE.md](OFFRE.md) | **L'offre v1, en une page** (version client : `site/offre/index.html`) |
| [contrat/bon-de-commande.md](contrat/bon-de-commande.md) | Bon de commande et conditions de garantie (à faire relire) |
| [contrat/continuation.md](contrat/continuation.md) | Offre récurrente après 90 jours (Continu, Continu+) |
| [rebrand/rebrand-leadfactory.mjs](rebrand/rebrand-leadfactory.mjs) | Renomme LeadFactory OS en Klimalead (testé) |
| [onboarding/CHECKLIST.md](onboarding/CHECKLIST.md) | De la signature au lancement en 10 jours, puis suivi jusqu'à J100 |
| [onboarding/](onboarding/) | Questionnaire de lancement, formulaire client, accès Meta et GoHighLevel |
| [clients/](clients/) | Modèle de dossier client (les vrais dossiers restent hors de Git) |
| [SKILLS-KLIMALEAD.md](SKILLS-KLIMALEAD.md) | Les 23 skills par étape, avec les consignes à copier |
| [PLAN-3-CLIENTS.md](PLAN-3-CLIENTS.md) | Le sprint pour signer les 3 premiers clients, avec la routine du jour |
| [scripts/cold-call.md](scripts/cold-call.md) | Script d'appel à froid et réponses aux objections |
| [scripts/sales-call.md](scripts/sales-call.md) | Script de l'appel de vente de 20 minutes, jusqu'à la signature |
| [scripts/suivi.md](scripts/suivi.md) | SMS et e-mails après un appel |
| [../site/index.html](../site/index.html) | Landing page Klimalead, à configurer puis déployer |
| [../site/demo/index.html](../site/demo/index.html) | Page démo à montrer au prospect, personnalisable en direct |
| [../vault/offer.md](../vault/offer.md) | L'offre détaillée et ses conditions |
| [leadfactory-profile.json](leadfactory-profile.json) | Ton brief, prêt à importer dans LeadFactory OS |

## Installer LeadFactory OS (l'application complète) sur ton ordinateur

Il faut Node.js 22.12+, Git et environ 4 Go libres. macOS ou Linux ; sous Windows, passer par WSL.

1. Télécharger sans l'onboarding interactif :

   ```bash
   npx --yes --package github:gquthier/leadfactory-os#v0.5.2 leadfactory init klimalead-os --no-onboard
   ```

2. Copier `leadfactory-profile.json` (ce dossier) dans `klimalead-os/`, puis importer le brief :

   ```bash
   cd klimalead-os && npm run factory -- onboard --profile leadfactory-profile.json
   ```

3. Lancer le logiciel et l'agent CEO :

   ```bash
   npm run factory
   ```

Le dashboard s'ouvre sur http://127.0.0.1:14320/admin/dashboard. Il reste sur ton ordinateur : rien n'est en ligne.

## Renommer l'application en Klimalead

Depuis ton installation LeadFactory OS (dossier `klimalead-os`), avec ce dépôt cloné à côté :

```bash
node ../klimalead/klimalead/rebrand/rebrand-leadfactory.mjs --project . --name Klimalead --color "#FF5A1F"
```

```bash
npm run app:typecheck && npm run app:test && npm run factory
```

Le script remplace les textes visibles « LeadFactory » et « Lead Factory » (menus, titres, e-mails, prompts des agents) et met l'orange Klimalead comme couleur principale. Il ne touche ni au code, ni aux variables d'environnement, ni aux licences. Ajoute `--dry-run` pour voir la liste des changements sans rien écrire. Après une mise à jour de LeadFactory OS, relance-le.

La licence MIT autorise le renommage ; garde le fichier LICENSE et les notices de tiers.
