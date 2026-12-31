---
subtitle: Eingebettetes Handbuch · crABI
---

# crABI

crABI, Inline-Assembly, Rohzeiger und GPU-bezogene Funktionen bieten Low-Level-Schnittstellen, sind jedoch keine grenzenlosen Fluchtwege. Interpreter, native Backends und reale Geräte haben unterschiedliche Support-Umfänge.

> Inhalt basierend auf: `docs/grammar/compiler/ffi-*.md`, `docs/inline-asm.md`, `docs/embedded.md` und `docs/capability-matrix.md`.


`crabi` markiert Funktionen, Deklarationsgruppen und Strukturen, die C-Grenzen überschreiten, und `extern "C"` ist der entsprechende Alias.

```vy
crabi mod libc {
    fn abs(x: i64) -> i64;
}

crabi fn answer() -> i64 { 42 }
```

`crabi mod` wird zum Importieren von Deklarationen verwendet, `crabi fn` kann importieren oder exportieren und `crabi struct` verwendet ein C-kompatibles Layout. Der Interpreter unterstützt keine grenzüberschreitenden Aufrufe, daher sollten Kompilierungspfade wie `vyc asm` oder `vyc exe` verwendet werden.
