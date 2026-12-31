---
subtitle: Paramètres, paramètres variadiques, lambdas de fin et valeurs appelables
intro: Paramètres par défaut, arguments nommés, varargs de tableau, lambdas de fin et modèles appelables unifiés.
points:
  - Paramètres par défaut et arguments nommés
  - Participation variable au lambda suiveur
  - Capture de fermeture et valeurs de fonction
---

# Fonctions et fermetures

Les fonctions prennent en charge les arguments par défaut, les arguments nommés, les arguments variadiques et les lambdas de fin. Les fermetures et les valeurs de fonction sont portées par un modèle appelable unifié, et les capacités de commodité d'appel seront finalement normalisées pour effacer les appels ordinaires.

> Contenu basé sur : `docs/grammar/lang/functions-parameters.md`, `functions-callable-model.md` et `docs/callable-implementation.md`.

## Paramètres par défaut

Les paramètres par défaut doivent être consécutifs à la fin :

```vy
fn Button(label: str, width: i64 = 0) -> View
Button("确认")
Button("确认", 100)
```

Les expressions par défaut sont réévaluées à chaque site d'appel, plutôt qu'une seule fois lorsque la fonction est définie. Les inadéquations de types de paramètres et les paramètres requis manquants sont diagnostiqués.

## arguments nommés

Les paramètres réels nommés utilisent `名称 = 值`, et les paramètres de position sont toujours occupés à partir de la gauche :

```vy
rect(1, 2, w = 3)
rect(x = 1, y = 2, w = 3)
```

Les arguments explicites sont toujours évalués dans l'ordre dans lequel le code source est écrit, puis réorganisés par signature. Les noms inconnus, les couvertures en double et les paramètres manquants seront rejetés.

Les fonctions libres, les fonctions génériques, les méthodes héritées/traits et les déclarations externes prennent en charge les arguments nommés ; les valeurs de fonctions locales et les appels de fermeture ne portent pas de noms de paramètres et ne prennent donc pas en charge cette fonctionnalité.

## Paramètres variables de désucrage du tableau

```vy
fn Row(...children: View) -> View
Row(a, b, c)
Row()
```

`children` du côté définition est un tableau `[View]` ordinaire, et les paramètres réels redondants du côté appelant seront regroupés dans des tableaux. Les paramètres des variables doivent être à la fin et n'avoir aucune valeur par défaut. extern n'utilise pas cette forme désucrée.

Le type de valeur de fonction conserve uniquement la forme fixe `fn([T])` et ne sera pas automatiquement reconditionné lorsqu'il est appelé via la valeur de fonction.

## lambda final

```vy
Button("确认") { submit(); }
Button("确认") { |ev: Ev| handle(ev) }
```

La fermeture finale correspond au dernier paramètre. Les blocs qui ne commencent pas par `|` sont traités comme des fermetures à paramètre zéro ; les fermetures avec des paramètres nécessitent une annotation explicite du type de paramètre dans le chemin de compilation natif.

L'analyseur supprime les lambdas de fin en tête de `if`, `while`, `for`, `match` et `with` pour éviter de confondre le corps du flux de contrôle avec une fermeture.

## Fermetures et captures

Les fermetures peuvent capturer l'environnement, et les valeurs de fonction et les fermetures peuvent participer à des appels d'ordre supérieur. Le modèle appelable unifié couvre également :

- Capturez la disposition et la propriété.
- Protocole utilisateur `call` et ExactlyOnce.
- Prise en charge progressive pour posséder/emprunter du `dyn fn`.
- Lignes d'effet et spécialisations statiques d'objets appelables.
- Le `call` de Future est séparé du `poll`.

L’interpréteur, le backend de texte et la couverture ELF locale de ces fonctionnalités ne sont pas entièrement cohérents. En particulier, certains chemins natifs dyn fn seront toujours fortement rejetés et devraient être jugés en conjonction avec `docs/capability-matrix.md`.

Chapitre suivant, [Comprendre l'exécution, la vérification et la création de projets](/docs/beginner/tooling).
