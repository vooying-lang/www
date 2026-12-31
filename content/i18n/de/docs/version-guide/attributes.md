---
subtitle: Versionsleitfaden · Geschlossene Attributräume
---

# geschlossener Attributraum

Eigenschaften werden als `#[...]` an Sprachelemente angehängt und stellen strukturierte Metadaten wie bedingte Kompilierung, Layout, Tests, Ableitung und Compilerverhalten bereit. Die Sprachversion bestimmt, nach welchen Syntax- und Semantikregeln die Datei kompiliert wird.

> Inhalt basierend auf: `docs/grammar/lang/attributes.md`, `language-version.md` und `docs/langver.md`.


Eigenschaftsnamen, Ziele und Parameter werden von der einheitlichen Registrierung überprüft. Unbekannte Attribute sind standardmäßig schwere Fehler und können nicht stillschweigend von ähnlich geschriebenen Namen übergeben werden.

| Eigentum | verwenden |
|---|---|
| `#[cfg(...)]` | bedingte Kompilierung |
| `#[derive(...)]` | Abgeleitete Fähigkeitsliste |
| `#[test]`、`#[ignore]` | Eingabe testen und überspringen |
| `#[repr(C)]`、`#[packed]`、`#[align(N)]` | Datenlayout |
| `#[inline]`、`#[must_use]`、`#[deprecated]` | Optimierungs- und API-Nutzungsbeschränkungen |
| `#[no_std]`、`#[executor(...)]`、`#[task]` | Zielfunktionen und Ausführungskonfiguration |

Eigenschaften können an legale Hosts wie Paketstämme, Sprachelemente, Zuordnungen, Felder und Varianten angehängt werden. Eigenschaften auf Anweisungsebene und Ausdrucksebene sind nicht Teil der aktuellen Grammatik.
