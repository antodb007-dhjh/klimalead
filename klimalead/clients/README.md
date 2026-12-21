# Dossiers clients

Un dossier par client signé : copier `_modele/` vers `clients/<nom-client>/` (ex. `clients/dupont-thermique/`).

**Ces dossiers ne sont jamais versionnés dans Git** (voir `.gitignore`) : ils contiennent des données de clients et de leurs prospects. Seul `_modele/` est dans le dépôt. Sauvegarde-les ailleurs (disque chiffré, Drive privé), ou travaille-les dans ton installation LeadFactory OS.

| Dossier | Contenu | Skill qui le remplit |
|---|---|---|
| `00-onboarding/` | `onboarding-form.md` (copié de `../../onboarding/onboarding-form-modele.md`), contrat signé, accès obtenus | `client-onboarding-flow` |
| `01-deep-search/` | Recherche marché : vocabulaire des propriétaires, objections, angles | `deep-search` |
| `02-competitor-ads/` | Pubs des concurrents locaux | `competitor-ads-research` |
| `03-campaign-proposal/` | Plan de campagne validé | `campaign-proposal` |
| `05-meta-ads/` | Textes et briefs visuels des pubs | `meta-ads-copywriter`, `meta-ads-creative-framework`, `creative-statics` |
| `06-landing-page/` | Page de demande du client (part de `site/demo/`) | `cold-traffic-landing-page` |
| `07-meta-setup/` | Configuration de campagne prête à lancer | `meta-campaign-launcher` |
| `09-notifications/` | Alertes de nouvelles demandes | `meta-lead-notifications` |
| `10-sales/` | Notes d'appels avec le client | `sales-call-analyzer` |
| `12-reporting/` | Rapports du lundi, bilan J75 | `agency-client-success` |
