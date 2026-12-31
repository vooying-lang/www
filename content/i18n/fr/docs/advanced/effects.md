---
subtitle: Rendre les effets secondaires visibles via les interfaces
intro: La ligne d'effet décrit la capacité de la fonction, le gestionnaire explique l'opération et la suite unique reprend le calcul.
points:
  - Lignes d'effet et gestionnaires
  - Extension linéaire unique
  - Contrôle d'accès en aperçu v6
---

# effet algébrique

Les effets algébriques séparent « ce qui est calculé pour faire » de « comment les effets secondaires sont expliqués ». Les lignes d'effet décrivent les capacités des fonctions, les gestionnaires gèrent les opérations dans la portée lexicale et les continuations ponctuelles reprennent les calculs capturés.

> Contenu basé sur : `docs/effects.md`, `docs/grammar/lang/effect-handlers.md` et `docs/langver.md`. Les gestionnaires d'effets utilisent la version 6 pour prévisualiser le contrôle d'accès, et la version linguistique par défaut ne sera pas automatiquement avancée en raison de la mise en œuvre.

## Un exemple d’État complet

```vy
effect State<S> {
    fn get() -> S;
    fn set(value: S);
}

handler LocalState(initial: i64) for State<i64> {
    let mut current = initial;

    get() => resume(current)
    set(value) => {
        current = value;
        resume(())
    }
}

fn answer() -> i64 with {State<i64>} {
    perform State::<i64>::set(42);
    perform State::<i64>::get()
}

fn main() {
    with LocalState(0) {
        println(answer());
    }
}
```

`perform` est un point de transfert de contrôle explicite, dynamiquement la dernière opération de traitement du gestionnaire. `with LocalState(0)` installe le gestionnaire, et les paramètres et l'état privé du gestionnaire sont initialisés indépendamment à chaque fois qu'il est activé.

## Lignes d'effets et interfaces de fonctions

Les fonctions peuvent écrire des lignes d'effet après le type de retour, intégrant les effets secondaires au contrat d'interface. Les lignes d'effets sont désordonnées et idempotentes, et les instances génériques sont des effets différents. Par exemple, `State<i64>` et `State<str>` ne peuvent pas être mélangés.

Une ligne d'effet vide `{}` signifie simplement qu'il n'y a aucun effet algébrique que vylang peut retracer, mais ne signifie pas qu'elle est mathématiquement pure, qu'elle n'a pas de panique, qu'elle n'a pas d'allocation ou qu'elle peut être supprimée arbitrairement.

## Formulaire de gestionnaire

| formulaire | Comportement | Scénarios applicables |
|---|---|---|
| deep | Réinstallez le gestionnaire lorsque la récupération est retardée | Les opérations ultérieures sont toujours interprétées par le même processeur |
| shallow | Ne pas réinstaller le gestionnaire pendant la récupération | Traitez uniquement l'étape actuelle et renvoyez-la plus tard à la couche externe. |
| partial | Les opérations non couvertes sont transférées vers l'extérieur | Combinez plusieurs processeurs avec des responsabilités différentes |

Les gestionnaires non partiels doivent couvrir toutes les opérations. `return` n'est exécuté que lorsque le corps principal se termine normalement ; `forward` transmet à la couche externe la même opération avec l'instantané des paramètres d'origine pour éviter une évaluation répétée.

## Renouvellement unique

`resume(v)` restaure le renouvellement actuel et `resume(k, v)` restaure le renouvellement explicite. Renouvellement de mouvement uniquement, non clonable, `!Send` au niveau de l'utilisateur, restauré au plus une fois.

Les renouvellements ne peuvent pas s'étendre sur les tâches, les crABI ou les périodes d'activation du gestionnaire correspondantes. Le calcul capturé est détruit et son chemin de dépôt est exécuté lorsqu'il n'est pas restauré ; les tirs multiples, la sérialisation et l'activation des évasions extra-périodes ne font pas partie de la conception actuelle.

## Compiler et exécuter

Le compilateur choisit en fonction du flux de contrôle :

- direct : un corps pur ou un chemin qui peut être renvoyé directement.
- trampoline : récupération continue de la queue et transmission transparente.
- Capture universelle : récupération sans queue, inconnue temporaire ou dynamique, à l'aide d'images de continuation sans pile.

Le chemin de capture universel est une garantie infaillible d’exactitude permanente. L'interprète, ELF local, et le backend d'assemblage de texte partagent les mêmes règles d'exécution.

Comptime autorise uniquement les effets purs fermés et les `Fs::read(path)` restreints ; Les écritures asynchrones, réseau, processus, horloge, aléatoires non amorcées et autres fichiers sont refusées par défaut.

Chapitre suivant, [Comprendre l'architecture du compilateur](/docs/advanced/architecture), ou continuer à explorer la [Bibliothèque d'exemples](/examples).
