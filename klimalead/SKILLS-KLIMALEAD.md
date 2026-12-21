# Les 23 skills LeadFactory, version Klimalead

Les skills sont dans `skills/`. Dans ce dépôt, Claude Code les charge automatiquement (lien `.claude/skills` → `skills/`). Sur ton ordinateur, pour les avoir dans toutes tes sessions Claude Code :

```bash
node scripts/install-skills.mjs --target ~/.claude/skills
```

LeadFactory OS les installe aussi de son côté. Un skill **prépare** un livrable ; il n'envoie, ne publie et ne dépense rien sans ton accord.

Pour chaque étape : le skill, et la consigne à copier dans Claude Code (remplace `<client>`).

## 1. Trouver et signer des clients

| Besoin | Skill | Consigne |
|---|---|---|
| Plus de prospects | `data-scraping`, `deep-search` | « Complète ma liste de prospects RESCert avec le site web et la présence Facebook de chaque installateur de la province de Namur. Sources et dates obligatoires. » |
| Améliorer l'appel à froid | `cold-call-expert` | « Réécris `klimalead/scripts/cold-call.md` avec ces objections entendues cette semaine : … » |
| Séquence e-mail après appel | `outbound-sequence-writer` | « Écris une séquence de 3 e-mails de suivi pour les installateurs joints qui ont dit "envoyez-moi un mail". Offre : `klimalead/OFFRE.md`. » |
| Débriefer un appel de vente | `sales-call-analyzer` | « Analyse cette transcription d'appel avec <client> et range le brief dans `klimalead/clients/<client>/10-sales/`. » |
| Proposition personnalisée | `devis-vercel-generator` | « Fais la proposition commerciale de <client> à partir de son brief d'appel et de `klimalead/OFFRE.md`. » |
| Relancer après proposition | `sales-follow-up-sequence` | « Prépare les relances pour les propositions envoyées sans réponse depuis 3 jours. » |
| Revoir l'offre | `agency-offer-design` | « Revois `klimalead/OFFRE.md` avec les retours de mes 20 premiers appels : … » |

## 2. Onboarder un client signé

| Besoin | Skill | Consigne |
|---|---|---|
| Tout le dossier d'un coup | `client-onboarding-flow` | « Onboarde <client> : le formulaire est dans `klimalead/clients/<client>/00-onboarding/onboarding-form.md`, le dossier client est `klimalead/clients/<client>/`. » |
| Recherche marché | `deep-search` | « Fais les 3 rapports de recherche pour <client> : propriétaires wallons qui envisagent une pompe à chaleur. » |
| Pubs des concurrents | `competitor-ads-research` | « Analyse les pubs Meta actives des concurrents de <client> listés dans son formulaire. » |
| Plan de campagne | `campaign-proposal` | « Rédige la proposition de campagne de <client>, objectif 20 demandes qualifiées en 90 jours à 30 €/jour. » |

## 3. Produire et lancer

| Besoin | Skill | Consigne |
|---|---|---|
| Textes des pubs | `meta-ads-copywriter` | « Écris le pack de pubs de <client> en 3 angles, vouvoiement, sans promesse chiffrée d'économies. » |
| Visuels | `creative-brief`, `creative-statics`, `creative-statics-v2`, `meta-ads-creative-framework` | « Prépare 6 visuels statiques pour <client> à partir de ses photos de chantiers. » |
| Page de demande | `cold-traffic-landing-page` | « Construis la page de demande de <client> à partir de `site/demo/index.html`, à ses couleurs, panneau de démo retiré. » |
| Vidéo de vente (option) | `vsl-copywriter`, `vsl-end-to-end-builder` | « Écris un script vidéo de 3 minutes pour la page de <client>. » |
| Configurer la campagne | `meta-campaign-launcher` | « Prépare la campagne de <client> en statut pause. Je l'active moi-même. » |
| Alertes de demandes | `meta-lead-notifications` | « Mets en place l'alerte e-mail à chaque nouvelle demande du formulaire de <client>. » |

## 4. Suivre et garder le client

| Besoin | Skill | Consigne |
|---|---|---|
| Campagne qui faiblit | `rework-campaign` | « Audite les pubs de <client> sur les 14 derniers jours et propose quoi couper et quoi relancer. » |
| Rapport du lundi, bilan J75 | `agency-client-success` | « Prépare le rapport de la semaine de <client> et, à J75, son bilan avec une proposition de suite. » |

## Ce qu'il faut connecter pour aller au bout

| Outil | Pour quels skills | État |
|---|---|---|
| Compte Meta (accès partenaire du client, token API) | `competitor-ads-research`, `meta-campaign-launcher`, `meta-lead-notifications`, `rework-campaign` | À connecter dans LeadFactory OS → Setup |
| Génération d'images | `creative-statics`, `creative-statics-v2` | Optionnel : sinon, les briefs sont faits à la main dans Canva |
| GoHighLevel | Qualification, alertes, pipeline | À configurer : `onboarding/acces-meta-ghl.md` |
