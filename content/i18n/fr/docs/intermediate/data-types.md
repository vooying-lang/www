---
subtitle: Types récursifs, SIMD, types raffinés et domaines
intro: Capacités de type avancées pour la modélisation des données, les calculs numériques et les contrats limites.
points:
  - Types de données récursives et énumérations multi-charges utiles
  - Vecteur de voie SIMD
  - Types de raffinement et domaines
---

# Type avancé

En plus des scalaires, des structures et des énumérations de base, vylang fournit également des types de données récursifs, des énumérations multi-charges, des vecteurs de voies SIMD, des types raffinés et des champs de sujet. Ils servent respectivement à la modélisation des données, aux calculs numériques et aux contrats limites.

> Contenu basé sur : `docs/grammar/lang/types-*.md`, `science-domains.md` et `docs/langver.md`.

## Types de données récursives et Box

L'ADT récursif nécessite un niveau explicite d'indirection pour rompre la disposition infinie. `Box<T>` fournit un handle de tas qui permet aux énumérations récursives et aux structures récursives d'avoir une taille finie.

Le compilateur vérifie la validité des définitions récursives au lieu de déborder silencieusement pendant la phase de calcul de mise en page. L'énumération à charges utiles multiples gère la construction, la mise en page et la correspondance de modèles de balises et de charges utiles de données multiples de manière unifiée.

## Vecteur de voie SIMD

Les types de vecteurs à largeur fixe sont disponibles à partir de la version linguistique 0.15 :

```vy
let a: f64x4 = [1.0, 2.0, 3.0, 4.0];
let b = a * 2.0;
let lanes = a.to_array();
```

La matrice de types couvre `i8/u8/i16/u16/i32/u32/i64/u64/f32/f64` avec une largeur totale de 64, 128, 256, 512 bits. Les combinaisons d'éléments et de largeurs en dehors de la matrice sont explicitement rejetées.

- Lorsque des scalaires sont mélangés avec des vecteurs, les scalaires éclaboussent automatiquement.
- La comparaison de vecteurs produit un masque fortement typé et ne produit pas directement un booléen.
- Le masque est utilisé via `all()`, `any()`, `none()` et `blend()`.
- Prend en charge la lecture et l'écriture de voie, la lecture aléatoire, l'inversion, la réduction et la conversion voie par voie.

L'interpréteur utilise l'exécution voie par voie comme base sémantique. Le côté natif sélectionne la scalarisation, la décomposition SSE/AVX ou le chemin compressé correspondant en fonction du type et des capacités cibles. L'existence d'un certain ISA ne peut pas être considérée comme disponible pour tous les hôtes.

## Type de raffinement

Depuis la version 0.17 du langage, vous pouvez ajouter des prédicats booléens purs aux types scalaires :

```vy
type Pos = i64 where self > 0;
type Pct = i64 where self in 0..=100;
```

Le type raffiné est le même que la disposition du type de base, et il n'y a aucun coût supplémentaire pour l'élargissement vers le type de base ; lors de l'entrée dans le domaine raffiné, des vérifications des limites sont nécessaires.

La vérification peut avoir lieu lors de l'entrée des paramètres, du retour, de la liaison let, de l'écriture du champ et de la conversion `as`. La chaîne de preuve hiérarchique élimine les vérifications prouvables et conserve les hypothèses vérifiées lorsqu'elles ne peuvent pas être prouvées.

`#[prove]` nécessite que tous les points de contrôle de la fonction soient vérifiables au moment de la compilation. Les éléments de conteneur, la réaffectation, le crABI et autres formulaires non ouverts seront explicitement rejetés.

## Domaine

`with mathematics/physics/chemistry` fournit une entrée de domaine pour l'informatique en question. Les déclarations de domaine sujet, les enregistrements DomainOp, les capacités, les versions et les solutions de secours vont tous dans l'interface du package et créent une empreinte digitale.

L'implémentation actuelle et la planification des objectifs doivent être séparées : la simulation de processeur, la bibliothèque ordinaire, le DomainOp natif et l'exécution réelle de l'appareil sont des états différents et doivent être jugés en conjonction avec `docs/capability-matrix.md`.

Chapitre suivant, [Comprendre les attributs et les versions linguistiques](/docs/intermediate/attributes).
