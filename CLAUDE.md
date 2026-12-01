# RÈGLE PRIORITAIRE — site regroupé (1er décembre 2026)

epaviste-idf-pro.fr est regroupé dans **https://monepaviste.com** (dépôt epave-angel, projet Lovable 57f8dbee-9dcd-4d86-846a-ba73d13ebe09), le site épaviste relié à la fiche Google du propriétaire.

- Toutes les pages de ce site redirigent en **301** vers leur équivalent sur monepaviste.com (vercel.json, clé `redirects`). Les villes sans page sur monepaviste vont vers la page de leur département ; les articles sans équivalent vont vers /blog.
- **Ne publie plus rien ici** (pas d'article, pas de page). Le contenu d'origine est conservé sur la branche `sauvegarde-avant-regroupement-2026-12-01`.
- Quand un ancien article ou une ancienne ville est repris sur monepaviste.com, ajoute une redirection explicite dans vercel.json, AVANT les deux règles générales (`/blog/:slug*` et la règle finale), puis push sur main.
- Ne supprime pas ce dépôt ni le projet Vercel, et garde le domaine actif au moins un an.
