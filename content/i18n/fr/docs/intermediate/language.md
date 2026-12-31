---
subtitle: Systèmes de types, correspondance de modèles et valeurs appelables
intro: En plus de la syntaxe de base, combinez des fonctionnalités génériques, des traits, des énumérations, des fermetures et des expressions au niveau des instructions.
points:
  - Combiner des génériques et des traits
  - Organiser les branches à l'aide de la correspondance de modèles
  - Comprendre les valeurs des fonctions et les limites des capacités d'exécution
---

# Guide linguistique

Ce guide est destiné aux lecteurs qui savent déjà écrire des programmes de base, en se concentrant sur la combinaison d'expressions, de génériques, de traits, d'énumérations et de valeurs appelables dans des structures de programme réutilisables.

## Organisez les calculs avec des expressions

`if`, `match` et `loop` peuvent tous produire des valeurs. L'expression à la fin de la fonction devient directement la valeur de retour, donc les branches et les calculs peuvent être écrits dans la même couche :

```vy
fn fib(n: i64) -> i64 {
    if n < 2 { n } else { fib(n - 1) + fib(n - 2) }
}
```

`guard` convient pour exclure les conditions qui ne répondent pas à l'entrée de fonction, afin que la logique principale reste claire :

```vy
guard valid(input) else {
    return;
}
```

## Génériques et contraintes de type

Les génériques permettent à la même définition de s'appliquer à plusieurs types concrets tout en conservant les contrôles au moment de la compilation :

```vy
fn identity<T>(value: T) -> T { value }

let number = identity::<i64>(42);
let text = identity("vylang");
```

Utilisez des traits lorsque vous avez besoin d’exprimer des capacités partagées. Les contraintes génériques sont vérifiées lors de l'instanciation, et les types qui ne satisfont pas aux contraintes ne peuvent pas entrer dans la fonction ou la structure de données correspondante.

Les fonctions génériques, les structures, les énumérations et les impl génèrent tous des instances concrètes. `dyn Trait` est utilisé pour les objets qui doivent être traités avec différentes implémentations au moment de l'exécution ; les scénarios applicables et les restrictions des deux méthodes sont différents.

## Traitement des structures de données avec correspondance de modèles

`match` peut désassembler les champs de charge utile et de structure de l'énumération, et regrouper la forme des données et les branches de traitement :

```vy
enum Shape {
    Circle(f64),
    Rect { w: f64, h: f64 },
}

fn area(shape: Shape) -> f64 {
    match shape {
        Shape::Circle(r) => 3.141592 * r * r,
        Shape::Rect { w, h } => w * h,
    }
}
```

`Option<T>` et `Result` sont traités de la même manière, rendant les informations d'absence et d'échec explicites dans le type.

## Fonctions, fermetures et valeurs appelables

Les fonctions et les fermetures peuvent être transmises par valeur. Les fermetures peuvent capturer des valeurs dans leur environnement et conviennent pour transmettre un comportement à des interfaces telles que des tâches de tri, de parcours ou asynchrones.

Les paramètres par défaut, les arguments nommés et les lambdas de fin peuvent réduire les passe-partout répétitifs ; lorsque vous utilisez ces fonctionnalités, vous devez toujours garder la signification des paramètres et capturer les relations claires.

## Capacité d’expression au niveau des déclarations

`for x, i in xs` peut obtenir des éléments et des indices en même temps ; les types avec le protocole `next` peuvent également participer à l’itération. L'interpolation de chaîne utilise `f"...{expr}..."`.

La grammaire peut être analysée, mais cela ne signifie pas que chaque méthode d'exécution prend en charge la même fonctionnalité. Lorsque la sortie native ou d’autres domaines d’exécution sont impliqués, la description actuelle de la fonctionnalité doit également être vérifiée.

Chapitre suivant, [Une plongée approfondie dans les génériques et les traits] (/docs/intermediate/generics). Les types et modules couramment utilisés peuvent être trouvés dans le [Manuel de la bibliothèque standard] indépendant (/docs/standard-library).
