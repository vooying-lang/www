---
subtitle: Release-Handbuch · Bedingte Kompilierung
---

# bedingte Kompilierung

```vy
#[cfg(debug)]
fn debug_hook() { }

#[cfg(all(unix, not(feature = "gui")))]
fn headless() { }
```

Prädikate unterstützen bloße Schlüssel, `key = "value"`, `all`, `any`, `not` und boolesche Konstanten. Mehrere parallele `#[cfg]`s werden als Konjunktionen behandelt.

Unbekannte CFG-Schlüssel geben eine Warnung aus und werden als undefiniert behandelt; Unbekannte Eigenschaftsnamen sind ein Fehler. Deaktivierte Elemente werden vor der Makroerweiterung entfernt, um unnötige E/A zur Kompilierungszeit zu vermeiden, die durch deaktivierte Makros und `embed_file` verursacht werden.
