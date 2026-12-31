---
subtitle: Compilation conditionnelle, dérivation et accès aux fonctionnalités
intro: Utilisez des attributs pour exprimer les métadonnées et clarifier les règles du code source via les versions linguistiques.
points:
  - Registre de propriété avec cfg
  - Protocole dérivé
  - modèle de version linguistique
---

# Propriétés et versions linguistiques

Les propriétés sont attachées aux éléments de langage sous la forme `#[...]` et fournissent des métadonnées structurées telles que la compilation conditionnelle, la mise en page, les tests, la dérivation et le comportement du compilateur. La version linguistique détermine l'ensemble de règles syntaxiques et sémantiques selon lequel le fichier est compilé.

> Contenu basé sur : `docs/grammar/lang/attributes.md`, `language-version.md` et `docs/langver.md`.

## espace d'attributs fermé

Les noms de propriété, les cibles et les paramètres sont vérifiés par le registre unifié. Les attributs inconnus sont des erreurs matérielles par défaut et ne peuvent pas être transmis silencieusement par des noms orthographiés de la même manière.

| propriété | utiliser |
|---|---|
| `#[cfg(...)]` | compilation conditionnelle |
| `#[derive(...)]` | Liste des capacités dérivées |
| `#[test]`、`#[ignore]` | Tester l'entrée et sauter |
| `#[repr(C)]`、`#[packed]`、`#[align(N)]` | Disposition des données |
| `#[inline]`、`#[must_use]`、`#[deprecated]` | Contraintes d’optimisation et d’utilisation des API |
| `#[no_std]`、`#[executor(...)]`、`#[task]` | Capacités cibles et configuration d’exécution |

Les propriétés peuvent être attachées à des hôtes légaux tels que les racines de packages, les éléments de langue, les associations, les champs et les variantes. Les propriétés au niveau des instructions et des expressions ne font pas partie de la grammaire actuelle.

## compilation conditionnelle

```vy
#[cfg(debug)]
fn debug_hook() { }

#[cfg(all(unix, not(feature = "gui")))]
fn headless() { }
```

Les prédicats prennent en charge les clés nues, `key = "value"`, `all`, `any`, `not` et les constantes booléennes. Plusieurs `#[cfg]` en parallèle sont traités comme des conjonctions.

Les clés cfg inconnues donnent un avertissement et sont traitées comme non définies ; les noms de propriétés inconnus sont une erreur. Les éléments désactivés seront supprimés avant l'expansion de la macro pour éviter les E/S inutiles au moment de la compilation causées par les macros désactivées et `embed_file`.

## dérivé

`#[derive(Clone)]` et les fonctionnalités de la famille Copy correspondantes sont implémentées par synthèse de champs, et les impl manuscrites ont toujours la priorité. Les paramètres génériques obtiendront les contraintes nécessaires, et le fait que l'instance satisfasse à la copie est déterminé de manière récursive par les paramètres réels spécifiques.

Des interdictions telles que `#[derive(!Clone)]` sont utilisées pour empêcher explicitement la synthèse. Le protocole de dérivation comporte des vérifications de cible, de champ et de nom réservé, et aucun nom ne peut être considéré comme dérivable.

## modèle de version linguistique

La version linguistique utilise le format `0.N.P`, et la version linguistique et la version du package ne sont pas confondues dans la phase pré-1.0 actuelle.

La priorité est la suivante :

1. Dossier de référence de `lang-version`.
2. `vy.toml` dans `[package] lang-version`.
3. La version linguistique par défaut du compilateur.

Le compilateur conserve également un historique des versions pris en charge. L'ensemble de versions pris en charge détermine la plage de déclaration légale. La dernière version prise en charge constitue la limite supérieure de la fonctionnalité. La version linguistique par défaut détermine uniquement la version utilisée pour les fichiers non déclarés.

## Exemple d'accès aux fonctionnalités

| Version | capacité représentative |
|---|---|
| 0.4 | const arguments génériques, en ligne pendant/pendant, asm |
| 0.6 | Aperçu des gestionnaires d'effets |
| 0.8 | macro déclarative |
| 0.11 | Protocole dérivé |
| 0.14 | génériques variadiques |
| 0.15 | Vecteur de voie SIMD |
| 0.17 | Type de raffinement |
| 0.19 | Modèle informatique appelable unifié |
| 0.23 | Accès déclaratif aux ressources |

Une version préliminaire ne devient pas automatiquement la version par défaut simplement parce que la fonctionnalité est implémentée. Vous devez également vérifier la version linguistique et les capacités du domaine d'exécution avant d'utiliser la fonctionnalité.

Chapitre suivant, [Comprendre crABI, l'assemblage en ligne et les limites de bas niveau] (/docs/intermediate/interop).
