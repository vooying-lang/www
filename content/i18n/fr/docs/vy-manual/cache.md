---
subtitle: Manuel VY · Mise en cache et reproductibilité
---

# Mise en cache et reproductibilité

Les clés de contenu codent les types d'action, les identités de package, les cibles de construction, les faits du compilateur, les options et les instantanés de source/actif en identifiants uniques. Le code source et les ressources statiques forment un instantané fixe lors de la première lecture afin d'éviter toute incohérence entre l'arborescence syntaxique et l'empreinte digitale provoquée par les modifications du disque lors de la construction.

Les objets de cache ont des versions de format et des contrôles d'intégrité ; les objets illégaux ou endommagés ne peuvent pas être utilisés comme produits valides et le comportement de restauration est effectué selon des étapes de cache spécifiques.

Étape suivante, [Apprendre les tests et la vérification](/docs/beginner/testing).
