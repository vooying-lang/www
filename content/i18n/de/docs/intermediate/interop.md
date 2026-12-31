---
subtitle: crABI, Inline-Assembly, Rohzeiger und GPUs
intro: Verstehen Sie explizite Sicherheitsgrenzen rund um C-Grenzen, native Schnittstellen und zugrunde liegende Funktionen.
points:
  - crABI- und C-Typen
  - Inline-Assembly und Rohzeiger
  - GPU- und bloße Leistungsgrenzen
---

# FFI und zugrunde liegende Fähigkeiten

crABI, Inline-Assembly, Rohzeiger und GPU-bezogene Funktionen bieten Low-Level-Schnittstellen, sind jedoch keine grenzenlosen Fluchtwege. Interpreter, native Backends und reale Geräte haben unterschiedliche Support-Umfänge.

> Inhalt basierend auf: `docs/grammar/compiler/ffi-*.md`, `docs/inline-asm.md`, `docs/embedded.md` und `docs/capability-matrix.md`.

## crABI

`crabi` markiert Funktionen, Deklarationsgruppen und Strukturen, die C-Grenzen überschreiten, und `extern "C"` ist der entsprechende Alias.

```vy
crabi mod libc {
    fn abs(x: i64) -> i64;
}

crabi fn answer() -> i64 { 42 }
```

`crabi mod` wird zum Importieren von Deklarationen verwendet, `crabi fn` kann importieren oder exportieren und `crabi struct` verwendet ein C-kompatibles Layout. Der Interpreter unterstützt keine grenzüberschreitenden Aufrufe, daher sollten Kompilierungspfade wie `vyc asm` oder `vyc exe` verwendet werden.

## Grenzüberschreitende Typen

| Kann crABI eingeben | Es ist keine direkte Eingabe möglich |
|---|---|
| Ganzzahl mit fester Breite, `usize`, `isize` | `str`、`String` |
| `f32`、`f64`、`bool` | `char`, Aufzählung, Tupel |
| `*mut T`、`*const T` | Arrays, Slices, Referenzen, Generika |
| Rekursiv darstellbares `crabi struct` | Nicht-C-darstellbare Aggregate und vy-spezifische Werte |

Der Text muss als Zeiger und mit expliziter Länge ausgedrückt werden, und das Heap-String-Layout von vylang kann nicht als NUL-terminierter C-String behandelt werden.

## Aufrufkonventionen und Links

Der aktuelle ABI basiert auf der x86-64-Aufrufkonvention. Ganzzahl- und Gleitkommaparameter verwenden jeweils entsprechende Register, und Aggregate, die das Registerkontingent überschreiten oder die Registerklassifizierung nicht erfüllen, werden gestapelt.

Selbst erstelltes ELF kann dynamische Linkinformationen für den Import generieren und `crabi fn` exportieren, um in die dynamische Symboltabelle einzutreten. Es gibt immer noch klare Grenzen für Callback-Trampoline, teilweise importierte Funktionsreferenzen, variable Gleitkommazahlen und weitere Formen der Verknüpfung.

## Inline-Montage

Inline-Assembly verwendet nur den nativen Kompilierungspfad und der Interpreter lehnt ihn explizit ab. Für `#[asm_syntax(intel)]` und `#[asm_syntax(att)]` müssen ausgewählte Dialekte, Zielregister, Einschränkungen und Speicheroperationen den entsprechenden ABI- und Sicherheitsgrenzen entsprechen.

Inline-Assembly-Fähigkeit bedeutet nicht, dass alle Anweisungen, alle Ziele und alle Ausführungsdomänen unterstützt werden. Das spezifische Formular unterliegt `docs/inline-asm.md` und Tests.

## Rohe Hinweise und unsichere Grenzen

Rohzeiger-Dereferenzierungen, teilweise externe Operationen, `unchecked`, Off-Bounds-Prüfung und Überlauf-Wraparound gehören zu den zugrunde liegenden Grenzen, die explizit ausgewählt werden müssen.

Sicherer Code kann sich nicht auf diese Notluken verlassen, um Eigentums-, Aliasing- oder Lebenszyklusprobleme zu verbergen. Nicht implementierte Formulare sollten lautstark abgelehnt werden, anstatt automatisch zu undefiniertem Verhalten zurückzukehren.

## GPU und eingebettet

`#[gpu]` markiert den Kernel. CPU-Simulator, `spirv-val`-Strukturüberprüfung und echte GPU-Geräteausführung sind drei verschiedene Zustände und können sich nicht gegenseitig ersetzen.

Das bare/no_std-Fähigkeits-Gate beweist nur die entsprechende Sprachteilmenge und das statische Budget und bedeutet nicht, dass alle Bare-Metal-Boot-, Verknüpfungs- und realen Gerätepfade abgeschlossen wurden. Die Zielfähigkeitsmatrix sollte vor dem Einsatz überprüft werden.

Kehren Sie zum [Sprachführer für Fortgeschrittene] (/docs/intermediate/Language) zurück oder gehen Sie zur [Beispielbibliothek] (/examples), um mit dem Üben fortzufahren.
