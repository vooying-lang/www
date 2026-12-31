---
subtitle: Manuel intégré · crABI
---

# crABI

crABI, l'assemblage en ligne, les pointeurs bruts et les fonctionnalités liées au GPU fournissent des interfaces de bas niveau, mais ce ne sont pas des voies de sortie illimitées. Les interprètes, les backends natifs et les appareils réels ont des étendues de prise en charge différentes.

> Contenu basé sur : `docs/grammar/compiler/ffi-*.md`, `docs/inline-asm.md`, `docs/embedded.md` et `docs/capability-matrix.md`.


`crabi` marque les fonctions, les groupes de déclaration et les structures qui traversent les frontières C, et `extern "C"` est l'alias équivalent.

```vy
crabi mod libc {
    fn abs(x: i64) -> i64;
}

crabi fn answer() -> i64 { 42 }
```

`crabi mod` est utilisé pour importer des déclarations, `crabi fn` peut importer ou exporter et `crabi struct` utilise une mise en page compatible C. L'interpréteur ne prend pas en charge les appels transfrontaliers, c'est pourquoi des chemins de compilation tels que `vyc asm` ou `vyc exe` doivent être utilisés.
