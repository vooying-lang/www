---
subtitle: crABI, assemblage en ligne, pointeurs bruts et GPU
intro: Comprenez les limites de sécurité explicites autour des limites C, des interfaces natives et des fonctionnalités sous-jacentes.
points:
  - Types crABI et C
  - Assemblage en ligne et pointeurs bruts
  - GPU et limites des capacités nues
---

# FFI et capacités sous-jacentes

crABI, l'assemblage en ligne, les pointeurs bruts et les fonctionnalités liées au GPU fournissent des interfaces de bas niveau, mais ce ne sont pas des voies de sortie illimitées. Les interprètes, les backends natifs et les appareils réels ont des étendues de prise en charge différentes.

> Contenu basé sur : `docs/grammar/compiler/ffi-*.md`, `docs/inline-asm.md`, `docs/embedded.md` et `docs/capability-matrix.md`.

## crABI

`crabi` marque les fonctions, les groupes de déclaration et les structures qui traversent les frontières C, et `extern "C"` est l'alias équivalent.

```vy
crabi mod libc {
    fn abs(x: i64) -> i64;
}

crabi fn answer() -> i64 { 42 }
```

`crabi mod` est utilisé pour importer des déclarations, `crabi fn` peut importer ou exporter et `crabi struct` utilise une mise en page compatible C. L'interpréteur ne prend pas en charge les appels transfrontaliers, c'est pourquoi des chemins de compilation tels que `vyc asm` ou `vyc exe` doivent être utilisés.

## Types transfrontaliers

| Peut entrer dans le crABI | Impossible d'entrer directement |
|---|---|
| Entier à largeur fixe, `usize`, `isize` | `str`、`String` |
| `f32`、`f64`、`bool` | `char`, énumération, tuple |
| `*mut T`、`*const T` | Tableaux, tranches, références, génériques |
| `crabi struct` représentable de manière récursive | Agrégats représentables non C et valeurs spécifiques à vy |

Le texte doit être exprimé sous forme de pointeur et d'une longueur explicite, et la disposition de la chaîne de tas de vylang ne peut pas être traitée comme une chaîne C terminée par NUL.

## Conventions d'appel et liens

L'ABI actuel est basé sur la convention d'appel x86-64. Les paramètres entiers et à virgule flottante utilisent respectivement les registres correspondants, et les agrégats qui dépassent le quota du registre ou ne répondent pas à la classification du registre sont empilés.

ELF auto-produit peut générer des informations de lien dynamique pour l'importation et exporter `crabi fn` pour entrer dans la table des symboles dynamiques. Il existe encore des limites claires pour les trampolines de rappel, les références de fonctions importées partielles, les virgules flottantes variadiques et d'autres formes de liaison.

## assemblage en ligne

L'assemblage en ligne prend uniquement le chemin de compilation natif et l'interpréteur le rejettera explicitement. Pour les dialectes sélectionnés `#[asm_syntax(intel)]` et `#[asm_syntax(att)]`, les registres cibles, les contraintes et les opérations de mémoire doivent respecter les limites ABI et de sécurité correspondantes.

La capacité d'assemblage en ligne ne signifie pas que toutes les instructions, toutes les cibles et tous les domaines d'exécution sont pris en charge. Le formulaire spécifique est soumis à `docs/inline-asm.md` et à des tests.

## Pointeurs bruts et limites dangereuses

Les déréférencements de pointeurs bruts, les opérations externes partielles, `unchecked`, la vérification hors limites et le bouclage de débordement font partie des limites sous-jacentes qui doivent être explicitement sélectionnées.

Le code sécurisé ne peut pas s'appuyer sur ces trappes de secours pour masquer les problèmes de propriété, d'alias ou de cycle de vie. Les formulaires non mis en œuvre doivent être rejetés haut et fort, plutôt que de revenir automatiquement à un comportement indéfini.

## GPU et embarqué

`#[gpu]` marque le noyau. Le simulateur de processeur, la vérification de la structure `spirv-val` et l'exécution réelle du périphérique GPU sont trois états différents et ne peuvent pas se remplacer.

La porte de capacité bare/no_std prouve uniquement le sous-ensemble de langue et le budget statique correspondants, et ne signifie pas que tous les chemins de démarrage, de liaison et de périphérique réels ont été complétés. La matrice de capacités cibles doit être vérifiée avant utilisation.

Revenez au [Guide des langues intermédiaires](/docs/intermediate/langue) ou accédez à la [Bibliothèque d'exemples](/examples) pour continuer à vous entraîner.
