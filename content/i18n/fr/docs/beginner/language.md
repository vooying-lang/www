---
subtitle: Premières procédures, expressions et types de base
intro: Commencez par le premier programme et comprenez les entrées de fichiers, les expressions, les types à largeur fixe et la correspondance de modèles de base.
points:
  - Écrivez et exécutez votre premier programme
  - Utiliser des expressions et des types de base
  - Comprendre les énumérations, les valeurs nulles et les échecs
---

# Guide linguistique

Ce guide est destiné aux lecteurs qui découvrent vylang. Il vous suffit de préparer un fichier `.vy` pour écrire, exécuter et comprendre votre premier programme.

## premier programme

Nouveau `hello.vy` :

```vy
fn main() {
    println("Hello, vylang!");
}
```

`fn` déclare une fonction, `main` est le point d'entrée du programme et `println` génère une ligne de texte sur le terminal. Exécutez la commande suivante :

```bash
vyc run hello.vy
```

Lorsque vous devez générer des programmes natifs, utilisez :

```bash
vyc exe hello.vy
```

## Valeurs, variables et types

Utilisez `let` pour nommer la valeur. Le compilateur peut généralement déduire le type, ou il peut écrire le type explicitement :

```vy
let count: i64 = 21;
let doubled = count * 2;
println(doubled);
```

Au stade débutant, apprenez d’abord à connaître ces types courants :

| taper | utiliser | Exemple |
|---|---|---|
| `i64` | Entier signé 64 bits | `42` |
| `f64` | Nombre à virgule flottante 64 bits | `3.14` |
| `bool` | Jugement conditionnel | `true`、`false` |
| `char` | caractère unique | `'v'` |
| `str` | texte | `"hello"` |

Les valeurs numériques de différentes largeurs nécessitent une conversion explicite et le compilateur ne modifiera pas silencieusement la façon dont la valeur est représentée.

## Effectuer des sélections à l'aide d'expressions

`if` peut non seulement contrôler les branches d'exécution, mais aussi générer directement une valeur. Une expression sans point-virgule à la fin d'une fonction renvoie le résultat :

```vy
fn absolute(value: i64) -> i64 {
    if value < 0 { -value } else { value }
}

fn main() {
    println(absolute(-42));
}
```

Ce programme génère `42`. `-> i64` signifie que la fonction renvoie une valeur `i64`.

## Utiliser des énumérations pour exprimer différentes situations

Les énumérations mettent un ensemble explicite de possibilités dans le même type, et `match` les gère séparément :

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

`match` vérifie que toutes les situations ont une destination et sont adaptées à la description de la forme, de l'état et du résultat.

## Valeurs nulles et échec

vylang n’a pas de référence nullable. Utilisez `Option<T>` lorsque la valeur peut ne pas exister, utilisez `Result` lorsque l'opération peut échouer. Par exemple, après lecture du premier élément d’une liste, deux cas peuvent être traités explicitement :

```vy
match values.first() {
    Some(value) => println(value),
    None => println("empty"),
}
```

Chapitre suivant, [Fonctions d'apprentissage et fermetures] (/docs/beginner/functions).
