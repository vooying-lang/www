---
subtitle: Guide des versions · Espaces d'attributs fermés
---

# espace d'attributs fermé

Les propriétés sont attachées aux éléments de langage sous la forme `#[...]` et fournissent des métadonnées structurées telles que la compilation conditionnelle, la mise en page, les tests, la dérivation et le comportement du compilateur. La version linguistique détermine l'ensemble de règles syntaxiques et sémantiques selon lequel le fichier est compilé.

> Contenu basé sur : `docs/grammar/lang/attributes.md`, `language-version.md` et `docs/langver.md`.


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
