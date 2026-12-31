---
subtitle: Table d'index des erreurs de compilation · Propriété et emprunt
---

# Propriété et emprunt

La liaison d'origine ne peut pas continuer à être utilisée une fois la valeur déplacée ; l'emprunt en lecture seule et l'emprunt variable ne peuvent pas entrer en conflit. Lorsque vous rencontrez des erreurs associées, vous pouvez :

- Réduire la portée des emprunts.
- Ajustez l'endroit où le mouvement se produit.
- Clonez explicitement lorsque des valeurs indépendantes sont nécessaires.
- Réorganiser l’ordre d’accès aux données.

`mut` autorise uniquement les modifications de liaison et ne contourne pas les règles de déplacement ou d'emprunt.
