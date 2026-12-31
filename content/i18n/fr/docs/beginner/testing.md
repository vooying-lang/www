---
subtitle: Matrice de tests unitaires, de différenciation et de capacités
intro: "Utilisez le programme de vérification #[test] pour confirmer la plage de prise en charge du domaine d'exécution via des matrices différentielles et de capacités."
points:
  - Test unitaire de test vyc
  - Double backend et différentiel parallèle
  - Calibre des preuves de la matrice de capacités
---

# Tests et validation

vylang fournit à la fois des tests unitaires intrinsèques au langage et une vérification différentielle du compilateur. Le premier est utilisé pour vérifier le comportement du programme, et le second est utilisé pour confirmer que l'interpréteur, le backend de texte et l'ELF auto-produit conservent la même sémantique avec des domaines d'exécution différents.

> Contenu basé sur : `docs/grammar/lang/testing.md`, `docs/verification.md`, `docs/capability-matrix.md` et `docs/test-doc-plan.md`.

## Écrire des tests unitaires

```vy
fn add(a: i64, b: i64) -> i64 { a + b }

#[test]
fn adds() {
    assert_eq(add(1, 2), 3);
}

#[test(expect_panic = "out of bounds")]
fn rejects_invalid_index() {
    let values = [1];
    let _ = values[5];
}
```

La fonction de test doit être une fonction sans paramètre, non générique, non asynchrone/sans acteur qui renvoie `()` ou `Result<(), str>`. Le retour de `Err` est considéré comme un échec.

`#[ignore]` peut ignorer des tests et joindre des raisons. Les propriétés ne peuvent pas être placées par erreur à l’emplacement de la propriété racine du package. Les fichiers de test écrivent généralement en premier des fonctions auxiliaires ou d’autres éléments ordinaires.

## Exécuter des tests

```bash
vyc test math.vy
vyc test math.vy --filter=adds
vyc test math.vy --exact
vyc test math.vy --list
vyc test math.vy --nocapture
```

Le mode test n'exécute pas d'instructions de niveau supérieur ou `main`, mais enregistre uniquement les éléments et les constantes, puis appelle les fonctions de test une par une. Chaque test dispose d'un environnement indépendant et est exécuté en série par défaut.

La réussite des tests supprime la sortie standard par défaut ; les tests qui échouent ajoutent la sortie. `--nocapture` conserve toutes les sorties.

Actuellement, `vyc test` utilise l'interpréteur comme base de référence pour la sémantique d'exécution. L'exécution de tests natifs, `#[bench]` et `#[stress]` sont dans la portée ultérieure.

## Produits courants et code de test

`vyc run`, `exe`, `asm` et `build` supprimeront les fonctions de test pour empêcher le code de test de contaminer les produits ordinaires. Les vues d'examen telles que `parse`, `check`, `hir` et `lir` conservent toujours les informations correspondantes pour faciliter le diagnostic.

## Vérification différentielle du compilateur

| Valider les dimensions | But |
|---|---|
| interprète ↔ natif | Confirmer que la sémantique d'exécution est cohérente |
| Backend de texte ↔ ELF fait maison | Confirmez que les produits à double backend se comportent de manière cohérente |
| série ↔ parallèle | La planification de confirmation ne modifie pas le produit déterministe |
| cache froid ↔ cache chaud | Confirmer que la récupération du cache ne modifie pas les diagnostics et la production |
| Pinces positives et négatives | Vérification simultanée de la procédure judiciaire et rejet retentissant |

« Test réussi » ne prouve que les scénarios réellement couverts et ne peut pas être automatiquement mis à niveau vers une preuve formelle complète ou un engagement de capacité non testé.

## matrice de compétences

Les enregistrements `docs/capability-matrix.md` prennent en charge l'état par vérification statique, exécution interprétée, backend de texte, ELF local, SPIR-V, bare metal, capacité d'allocation et environnement hôte.

Lorsque vous lisez de la documentation ou écrivez un programme, vous devez également confirmer la version linguistique, le domaine d'exécution et les preuves de test. Les états cibles dans les documents de planification ne remplacent pas les capacités actuelles.

Chapitre suivant, [Consultez l'index des erreurs de compilation] (/docs/beginner/errors), ou revenez au [Guide linguistique du débutant] (/docs/beginner/langue).
