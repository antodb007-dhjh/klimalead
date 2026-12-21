# Sprint : 3 premiers clients Klimalead

Préparé le 2026-12-21. Objectif : 3 contrats signés et 3 frais de mise en place encaissés. Les volumes ci-dessous sont des cibles de travail recommandées, pas des statistiques : ajuste-les après la première semaine avec tes vrais chiffres.

## Le principe

Pour un premier client sans étude de cas, trois leviers font la vente :

1. **La garantie** : 20 demandes qualifiées en 90 jours ou mise en place remboursée. Le risque est chez toi, pas chez l'installateur.
2. **La démo à son nom** : avant l'appel de vente, montre-lui une page « Pompe à chaleur à [sa ville] – [son entreprise] » et une pub exemple. Il voit son futur système, pas une promesse.
3. **L'exclusivité par zone** : un seul installateur par secteur. C'est vrai, et ça crée une raison de décider vite.

Le canal principal reste le **téléphone** (tu es à l'aise) ; l'e-mail et le SMS servent seulement au suivi.

## Semaine 0 (2 jours) : la machine

- [x] Liste de départ : 286 entreprises wallonnes de la liste officielle RESCert « Pompes à chaleur » (https://rescert.be/fr/list?res_category=6), collectée le 2026-12-21, classées en priorités A/B/C. Fichier privé, hors du dépôt. La taille de l'équipe n'y figure pas : la vérifier dès le premier appel. Compléter ensuite avec Google Maps et les sites des fabricants.
- [ ] Importer la liste dans GoHighLevel (pipeline : À appeler → Joint → RDV fixé → Appel fait → Proposition → Signé / Perdu).
- [ ] Landing page Klimalead en ligne : nom de domaine, lien d'agenda, webhook du formulaire, n° d'entreprise et coordonnées (voir `site/index.html`, constantes en bas du fichier).
- [x] Page démo « installateur » réutilisable : `site/demo/index.html`. Panneau « Personnaliser la démo » (entreprise, ville, codes postaux, couleur) à remplir avant ou pendant l'appel ; la fiche de lead qualifiée s'affiche en direct.
- [ ] Contrat simple et facture de mise en place prêts (conditions de garantie de `vault/offer.md`). Faire relire le contrat.

## Semaines 1 à 3 : la routine quotidienne

| Créneau | Action | Cible du jour |
|---|---|---|
| 8 h – 10 h | Cold call : les installateurs sont joignables tôt, avant les chantiers | 40 appels |
| 10 h – 12 h | Préparer les démos des RDV du lendemain (page + pub exemple à leur nom) | toutes |
| 13 h – 14 h | SMS et e-mails de suivi (`scripts/suivi.md`) | tous les « joints » du jour |
| 14 h – 16 h | Appels de vente (20 min) | 1 à 2 |
| 17 h – 19 h | Second créneau de cold call : retour de chantier | 30 appels |
| Fin de journée | Mettre à jour le pipeline GHL ; noter objections entendues | 5 min |

**Repères à suivre chaque soir** : appels passés, gérants joints, RDV fixés, appels de vente faits, propositions envoyées, signatures. Si après 300 appels tu as moins de 5 RDV, change l'ouverture du cold call ; si tu as des RDV mais pas de signature, c'est l'appel de vente (on le retravaille avec tes enregistrements).

## Signer pendant l'appel, pas après

- Fin d'appel de vente : envoyer le contrat et la facture **pendant que tu es encore au téléphone** (signature électronique).
- Lancement uniquement après paiement de la mise en place.
- Pas de « je vous envoie une proposition et vous réfléchissez » : propose plutôt un second appel fixé à 48 h avec le décideur manquant.

## Après chaque signature

1. Onboarding dans LeadFactory (fiche client, checklist) et accès Meta par invitation.
2. Lancement des pubs en moins de 10 jours : c'est là que démarrent les 90 jours.
3. Demande un témoignage dès les premières demandes qualifiées : c'est la preuve qui rendra le client 4 beaucoup plus facile.

## Ce que l'IA fait pour toi dans ce sprint

| Tâche | Skill |
|---|---|
| Liste de prospects sourcée | `deep-search`, `data-scraping` |
| Scripts et suivi | `cold-call-expert`, `sales-follow-up-sequence` |
| Analyse de tes appels enregistrés (avec accord) | `sales-call-analyzer` |
| Proposition commerciale | `devis-vercel-generator`, `campaign-proposal` |
| Page démo et pubs | `cold-traffic-landing-page`, `meta-ads-copywriter`, `creative-statics` |

Les agents rédigent et préparent ; c'est toi qui appelles, envoies et signes.
