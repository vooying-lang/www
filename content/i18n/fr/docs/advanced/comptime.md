---
subtitle: macros comptime, réflexion et déclaratives
intro: L'évaluation, la réflexion de type, l'expansion des macros et les entrées contrôlées sont effectuées au moment de la compilation.
points:
  - évaluation comptime
  - Déclaration et réflexion sémantique
  - Macros déclaratives et dériver
---

# Temps de compilation et macros

Les calculs au moment de la compilation laissent le travail déterministe à la phase de construction. vylang réutilise l'interpréteur pour l'exécution comptime et fournit des génériques const, une réflexion, des macros déclaratives et un accès contrôlé aux fichiers au moment de la compilation.

> Contenu basé sur : `docs/grammar/lang/compile-comptime.md`, `compile-macros.md`, `docs/comptime-plan.md` et `docs/macros.md`.

## Blocs et expressions Comptime

```vy
fn fib(n: i64) -> i64 {
    if n < 2 { n } else { fib(n - 1) + fib(n - 2) }
}

let answer = comptime { fib(10) };
```

`comptime { ... }` est évalué au moment de la compilation et le résultat est transformé en une constante. Les positions qui nécessitent une valeur au moment de la compilation acceptent également des expressions uniques telles que `comptime fib(10)`.

Les noms d'exécution, les assertions ayant échoué, les résultats agrégés qui ne peuvent pas être repliés et le budget d'évaluation dépassé peuvent tous provoquer des erreurs de compilation explicites. Le nombre par défaut d'étapes d'évaluation a une limite supérieure pour empêcher des boucles infinies ou une expansion exponentielle de bloquer le compilateur.

## Modèle d'évaluation Const

Les expressions constantes restreintes utilisent le mini-évaluateur et les blocs comptime utilisent l'interpréteur complet, tous deux partageant une table de valeurs const globale.

Les entiers au moment de la compilation sont calculés à l'aide de champs infinis et sont restreints uniquement lorsqu'ils sont liés au type déclaré ; en cas de dépassement du champ de représentation du type cible, une erreur sera signalée au lieu de revenir en arrière silencieusement. Les entrées telles que `embed_file` entreront dans l'empreinte digitale de dépendance pour garantir que les modifications de contenu invalident le cache.

## réflexion

| API | utiliser |
|---|---|
| `typeInfo(T)` | Tapez les types, les noms, les champs, les variantes et les informations de mise en page disponibles |
| `fieldsOf(T)` | Noms et types de champs de structure |
| `variantsOf(T)` | Variantes d'énumération |
| `semanticTypeInfo(T)` | Informations sémantiques telles que impl, méthodes et effets après vérification de type |

La déclaration et la réflexion de mise en page sont utilisées dans Comptime ; la réflexion sémantique a une porte d'étape indépendante, et les premières informations du code source ne peuvent pas être utilisées pour prétendre être des faits sémantiques vérifiés par type.

## macro déclarative

`macro` est activé à partir de la version linguistique 0.8 :

```text
macro name {
    (matcher) => { transcriber }
}
```

Appelez en utilisant `name!(...)`, `name![...]` ou `name!{...}`. Prend en charge des fragments tels que des expressions, des types, des modèles, des instructions, des identifiants, des littéraux, des blocs, des chemins, la visibilité, des arborescences de jetons et des éléments.

L'expansion des macros est effectuée après la synthèse du module et avant le pliage comptime, avec une limite supérieure sur le nombre de tours d'expansion. Les liaisons communes produites par le transcripteur sont renommées en sites mixtes, réduisant ainsi le risque de capture accidentelle.

## Macros procédurales et dérivation

`comptime fn` peut gérer `syntax::Node` pour les macros procédurales de type fn. `#[derive(T)]` recherche `derive_T` par convention, la dérive sémantique se développe et revérifie les éléments générés après la vérification du type.

Les macros d'attributs, les bits de mode, le modèle d'hygiène complet SyntaxContext et le cache de déroulement sont toujours clairement délimités, et l'aire de conception ne peut pas toutes être considérée comme des capacités actuelles.

Chapitre suivant, [Comprendre les effets algébriques] (/docs/advanced/effects).
