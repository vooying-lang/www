---
subtitle: Règles sémantiques, limites de types et capacités d'exécution
intro: Des règles du code source aux résultats d'exécution, analysez de manière exhaustive le type, la propriété, la version linguistique et les limites des capacités.
points:
  - Analyser les règles du code source et les domaines d'exécution
  - Comprendre le type et les limites de propriété
  - Vérifier la preuve de la compétence actuelle
---

# Guide linguistique

Ce guide examine les règles de langage du point de vue d'un programme complet : dans quelle version linguistique se trouve le code source, comment les types et la propriété limitent les opérations et comment un morceau de code peut être exécuté pour produire des résultats cohérents.

## La version linguistique est le contrat du code source

La version linguistique détermine les règles utilisées dans le code source. Ce n'est pas le même concept que la version du package et la version du compilateur. Les fichiers peuvent déclarer leur propre version linguistique en utilisant frontmatter :

```vy
--- vy
lang-version = "0.3.0"
---

fn main() {
    println("Hello, vylang!");
}
```

Les déclarations au niveau du fichier ont priorité sur les valeurs par défaut au niveau du package dans `vy.toml` ; la version par défaut du compilateur est utilisée lorsqu'elle n'est pas déclarée. Lors de l'analyse du code inter-projets, vous devez d'abord confirmer les versions linguistiques respectives, puis déterminer si la syntaxe et le comportement sont cohérents.

## Saisir, déplacer et emprunter des procédures de contraintes courantes

Les types à largeur fixe spécifient la plage de représentation des valeurs, et les opérations sur les largeurs nécessitent une conversion explicite. Les génériques sont soumis à une vérification de type concrète après l'instanciation, et les contraintes de traits limitent les implémentations pouvant être utilisées.

Les valeurs non scalaires se déplacent par défaut. Une fois la propriété transférée, la reliure originale ne peut plus être utilisée ; `&T` exprime un emprunt en lecture seule et `&mut T` exprime un emprunt variable. Le compilateur analyse la source et la plage valide de références et rejette le code susceptible de produire des accès suspendus ou des emprunts conflictuels.

`mut` est uniquement autorisé à modifier la liaison en cours et ne change pas les règles de mouvement. Lorsque des valeurs indépendantes sont requises, le comportement de copie est défini par le type `clone()` ; le clonage d'un handle partagé n'équivaut pas à une copie complète des données qu'il contient.

## La sécurité nulle et les pannes appartiennent à des contrats de type

Le langage n'a pas de références nullables. La valeur de l'expression `Option<T>` peut être absente et l'opération d'expression `Result` peut échouer. L'appelant doit le gérer explicitement via `match`, `?`, etc.

Les risques tels que les indices, les `pop` nuls, les débordements, etc. sont gérés par des contrôles statiques ou des erreurs d'exécution déterministes. Lors de l'analyse du comportement de la fonction, ces résultats doivent être incorporés dans la compréhension de l'interface avec les valeurs de retour normales.

## La politique de recyclage ne change pas les règles de sécurité

Les trois engins de récupération `auto`, `explicit` et `off` partagent des disciplines de propriété et d'emprunt. Les stands modifient la façon dont les ressources sont recyclées, ne désactivent pas la vérification de type et n'autorisent pas les références non valides.

Le fichier `off` désactive le service de récupération de place et rejette explicitement la famille de types `Gc`. Lors du choix d'un équipement, vous devez prendre en compte les types de données partagées, les exigences déterministes et l'environnement d'exécution cible.

## Vérifier les capacités d'exécution actuelles

Le même code source peut être vérifié statiquement, interprété ou compilé de manière native. L'étendue du support pour chaque méthode de mise en œuvre doit être confirmée par des preuves de capacités réelles, et les capacités planifiées ne peuvent pas être considérées comme des comportements actuels.

```bash
vyc check app.vy
vyc run app.vy
vyc exe app.vy
```

Lorsque vous rencontrez des différences entre les méthodes d'exécution, limitez d'abord la portée du code source, puis vérifiez la version linguistique, les règles de type et d'emprunt, le niveau de recyclage et la description actuelle des capacités.

Le chapitre suivant, [Temps de compilation approfondi et macros] (/docs/advanced/comptime) ; vous pouvez également continuer vers [Comprendre l'architecture du compilateur] (/docs/advanced/architecture).
