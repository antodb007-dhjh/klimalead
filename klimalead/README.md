# Klimalead : démarrage rapide

Tout ce qui est propre à Klimalead est ici. Le reste du dépôt est le kit LeadFactory (v0.3, cockpit léger).

| Fichier | À quoi il sert |
|---|---|
| [OFFRE.md](OFFRE.md) | **L'offre v1, en une page** (version client : `site/offre/index.html`) |
| [contrat/bon-de-commande.md](contrat/bon-de-commande.md) | Bon de commande et conditions de garantie (à faire relire) |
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

Le nom « LeadFactory » est écrit dans une dizaine de fichiers de `full-app/src`. Dans ton installation, demande à l'agent CEO :

> Remplace les textes visibles « LeadFactory » et « Lead Factory » par « Klimalead » dans full-app/src (sidebar, titres, onboarding), sans toucher aux identifiants techniques, aux licences ni aux notices. Lance ensuite npm run app:typecheck et npm run app:test, puis redémarre le logiciel.

La licence MIT autorise le renommage ; garde le fichier LICENSE et les notices de tiers.
