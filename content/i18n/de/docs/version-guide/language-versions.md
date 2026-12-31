---
subtitle: Versionierungshandbuch · Sprachversionierungsmodell
---

# Sprachversionsmodell

Die Sprachversion verwendet das `0.N.P`-Format und die Sprachversion und die Paketversion werden in der aktuellen Version vor 1.0 nicht verwechselt.

Die Priorität ist wie folgt:

1. Dateivorderseite von `lang-version`.
2. `vy.toml` in `[package] lang-version`.
3. Die Standardsprachversion des Compilers.

Der Compiler verwaltet außerdem einen unterstützten Versionsverlauf. Der unterstützte Versionssatz bestimmt den rechtlichen Deklarationsbereich. Die neueste unterstützte Version ist die Obergrenze der Funktionalität. Die Standardsprachversion bestimmt nur, welche Version für nicht deklarierte Dateien verwendet wird.
