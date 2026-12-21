# Accès Meta et configuration GoHighLevel

## Partie 1 : instructions à envoyer au client

> Objet : Les accès pour lancer vos campagnes
>
> Bonjour [nom],
>
> Pour lancer vos campagnes, j'ai besoin d'un accès « partenaire » à vos outils Meta. Vous gardez la propriété de tout, et vous pouvez retirer l'accès à tout moment. Ne m'envoyez jamais de mot de passe.
>
> 1. Ouvrez business.facebook.com et connectez-vous avec le compte qui gère votre page.
> 2. Allez dans **Paramètres** → **Partenaires** (ou **Utilisateurs** → **Partenaires**) → **Ajouter** → **Donner à un partenaire l'accès à vos éléments**.
> 3. Saisissez l'ID de mon entreprise : **[ID Business Manager Klimalead]**.
> 4. Donnez l'accès à : votre **page Facebook**, votre **compte Instagram** et votre **compte publicitaire** (contrôle total, ou « gérer les campagnes »).
> 5. Vérifiez qu'un **moyen de paiement** est actif sur le compte publicitaire (Facturation).
>
> Si vous n'avez pas encore de Business Manager, dites-le-moi : on le crée ensemble en 10 minutes, en partage d'écran.
>
> [Prénom], Klimalead

Les menus de Meta changent souvent : si le client ne trouve pas, faire l'étape en partage d'écran.

## Partie 2 : configuration GoHighLevel (pour toi)

Faire une fois un **modèle (snapshot)** « Installateur PAC », puis le dupliquer pour chaque client.

**Sous-compte client**
- [ ] Sous-compte au nom du client, fuseau Europe/Brussels, langue française
- [ ] Utilisateur pour la personne qui rappelle (application mobile GHL)

**Pipeline « Demandes PAC »**
Nouvelle → Qualifiée → Contactée → Visite fixée → Devis envoyé → Signé / Perdu / Non qualifiée

**Formulaire ou questionnaire** (mêmes questions que `site/demo/index.html`)
Propriétaire ? Type de logement · Chauffage actuel · Délai du projet · Code postal · Nom · Téléphone · E-mail (facultatif) · Consentement à être recontacté

**Automatisation de qualification**
- [ ] Règles : propriétaire = oui, code postal dans la liste de la zone, délai ≤ 6 mois, téléphone au format belge
- [ ] Doublon : même téléphone déjà présent dans les 90 jours → Non qualifiée
- [ ] Qualifiée → alerte immédiate au client (SMS + e-mail) avec la fiche, étape « Qualifiée »
- [ ] Non qualifiée → étape « Non qualifiée », pas d'alerte au client
- [ ] Demande incomplète → SMS de relance automatique au particulier après 15 min
- [ ] Particulier qualifié → SMS de confirmation : « Merci, [entreprise] vous rappelle sous 24 h »
- [ ] Rappel au client si une demande qualifiée reste « Qualifiée » plus de 24 h (preuve pour la garantie)

**Suivi**
- [ ] Compteur de demandes qualifiées (tableau de bord du sous-compte)
- [ ] Source de chaque demande (campagne, pub) enregistrée
- [ ] Test de bout en bout avant lancement
