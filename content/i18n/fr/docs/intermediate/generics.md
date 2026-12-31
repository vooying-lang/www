---
subtitle: Monomorphisme, dépendances et répartition dynamique
intro: Utilisation complète et limites des paramètres de type, des génériques const, des packs de paramètres, des traits et des traits dyn.
points:
  - Monomorphisme générique
  - Traits et éléments associés
  - Répartition statique et trait dyn
---

# Génériques et traits

Les génériques permettent aux structures de données, aux fonctions et aux implémentations de réutiliser le même ensemble de définitions tout en conservant les types à largeur fixe et les vérifications statiques. vylang génère des instances spécifiques pendant la phase de vérification de type, et la compilation ultérieure traite uniquement ces instances sans effacer les génériques dans des conteneurs d'exécution non typés.

> Base de contenu : `docs/grammar/lang/generics.md`, `trait-*.md`, `docs/capability-matrix.md`.

## Paramètres de type et contraintes

Les paramètres génériques sont déclarés à l'aide de crochets angulaires et les contraintes peuvent être écrites dans des paramètres ou des clauses `where`. Les paramètres de type peuvent avoir des valeurs par défaut, et les fonctions, structures, énumérations, alias de type et impl peuvent tous utiliser des génériques.

```vy
fn identity<T>(value: T) -> T { value }

let a = identity::<i64>(42);
let b = identity("vylang");
```

La dérivation d'instance donne la priorité aux arguments explicites, suivie de l'utilisation d'annotations de type et enfin de la dérivation basée sur les paramètres et les valeurs de champ réels. Lorsque les informations nécessaires manquent ou que les contraintes ne sont pas satisfaites, le compilateur les rejettera explicitement.

## monomorphisme

`vyc check` génère des clés d'instance structurées pour les définitions et les arguments ordonnés, puis clone le modèle et le remplace. `Foo<3>` et `Foo<4>` sont de types différents, et la structure générique obtiendra également ses propres informations de disposition et de forme.

- Les fonctions et méthodes génériques génèrent des instances concrètes.
- Les types d'association sont normalisés par un Soi spécifique.
- La méthode par défaut est générée en fonction de l'environnement impl.
- Le déroulement récursif des instances a des points fixes et des contraintes budgétaires pour éviter une matérialisation infinie.

## Const générique

`const N: usize` permet aux valeurs de faire partie du type. Les entiers, les booléens, les caractères littéraux et les expressions constantes restreintes sont autorisés comme arguments, les arguments à virgule flottante et de chaîne sont actuellement explicitement rejetés.

La porte de version linguistique du paramètre réel Const est 0,4 ; le comportement de la porte des deux côtés de la déclaration et de l'appel est basé sur `docs/langver.md`.

## génériques variadiques

Les packs de paramètres de type sont disponibles depuis la version linguistique 0.14 :

```vy
fn apply<R, ...Ts>(f: fn(Ts...) -> R, ...args: Ts) -> R { f(args...) }
struct V<...Ts> { vals: Ts }
```

Le pack de paramètres doit être le dernier et au plus un. Le package est normalisé en tuple dans l'instance. `Ts...` n'est développé qu'à la position autorisée dans la liste de types, et l'expansion des bits de valeur nécessite la valeur de tuple correspondante.

## Traits et éléments associés

Les traits décrivent les capacités partagées et peuvent inclure des méthodes, des types associés, des constantes associées et des implémentations par défaut. Les traits génériques participent au monomorphisme ainsi qu'à l'impl, et les méthodes impl manuscrites inhérentes ou explicites ont priorité sur les méthodes par défaut.

Les alias de traits peuvent composer des traits existants, mais ne peuvent pas être des cibles implicites ; les anneaux d’alias et les anneaux de supertrait sont vérifiés.

## Répartition statique et trait dyn

La répartition statique est implémentée au moment de la compilation et convient à une abstraction sans coût. `dyn Trait` utilise des valeurs grasses pour transporter des données et des informations sur les tables virtuelles, ce qui convient aux scénarios nécessitant des objets hétérogènes.

- `is` peut être utilisé pour la vérification du type d'exécution des récepteurs dyn.
- Il existe des restrictions explicites sur la sécurité des objets, la coercition et les impl disponibles.
- Les domaines d'exécution SPIR-V, nus et autres de dyn Trait ont différents niveaux de prise en charge, vous devez donc vérifier la matrice de capacités.

Chapitre suivant, [Comprendre la gestion de la mémoire](/docs/intermediate/memory).
