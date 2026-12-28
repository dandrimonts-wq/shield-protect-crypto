# Shield Protect Crypto

Site vitrine bilingue français/anglais pour Shield Protect Crypto.

## Contenu

- `index.html` — page principale responsive.
- `styles.css` — charte graphique, mise en page responsive et navigation mobile.
- `script.js` — changement de langue, persistance de la préférence et menu mobile.
- `Article quantique.md` — article source sur les risques et enjeux quantiques.
- `Main.dc.html` — maquette de référence du tableau de bord PQR.
- `support.js`, `vendor/` — ressources de prévisualisation de la maquette Design Component.

## Modules de démonstration

L'application regroupe un radar PQR, un estimateur d'échange et de staking, un
tracker de portefeuille, des indicateurs de marché simulés, une checklist de
préparation post-quantique et un carnet d'adresses multichaînes. Les préférences,
le tracker et les adresses publiques sont conservés localement dans le navigateur.

Les cours et rendements sont fictifs : aucune transaction, délégation de staking,
analyse réseau ou opération cryptographique post-quantique n'est exécutée. Ne
jamais saisir de clé privée ou de phrase de récupération. Toute connexion à des
services réels nécessitera un backend sécurisé, des fournisseurs vérifiés et
une revue de sécurité.

## Aperçu local

Depuis la racine du dépôt :

```sh
python3 -m http.server 4173
```

Puis ouvrir `http://localhost:4173/`.
