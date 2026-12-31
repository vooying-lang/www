---
subtitle: Bedingte Kompilierung, Ableitung und Funktionszugriff
intro: Verwenden Sie Attribute, um Metadaten auszudrücken und Quellcoderegeln durch Sprachversionen zu verdeutlichen.
points:
  - Immobilienregister mit cfg
  - Abgeleitetes Protokoll
  - Sprachversionsmodell
---

# Eigenschaften und Sprachversionen

Eigenschaften werden als `#[...]` an Sprachelemente angehängt und stellen strukturierte Metadaten wie bedingte Kompilierung, Layout, Tests, Ableitung und Compilerverhalten bereit. Die Sprachversion bestimmt, nach welchen Syntax- und Semantikregeln die Datei kompiliert wird.

> Inhalt basierend auf: `docs/grammar/lang/attributes.md`, `language-version.md` und `docs/langver.md`.

## geschlossener Attributraum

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

## bedingte Kompilierung

```vy
#[cfg(debug)]
fn debug_hook() { }

#[cfg(all(unix, not(feature = "gui")))]
fn headless() { }
```

Prädikate unterstützen bloße Schlüssel, `key = "value"`, `all`, `any`, `not` und boolesche Konstanten. Mehrere parallele `#[cfg]`s werden als Konjunktionen behandelt.

Unbekannte CFG-Schlüssel geben eine Warnung aus und werden als undefiniert behandelt; Unbekannte Eigenschaftsnamen sind ein Fehler. Deaktivierte Elemente werden vor der Makroerweiterung entfernt, um unnötige E/A zur Kompilierungszeit zu vermeiden, die durch deaktivierte Makros und `embed_file` verursacht werden.

## abgeleitet

`#[derive(Clone)]` und die entsprechenden Funktionen der Copy-Familie werden durch Feldsynthese implementiert, und handgeschriebene Impl haben immer Vorrang. Generische Parameter erhalten die erforderlichen Einschränkungen, und ob die Instanz die Kopieranforderungen erfüllt, wird rekursiv durch die spezifischen tatsächlichen Parameter bestimmt.

Verbote wie `#[derive(!Clone)]` werden verwendet, um die Synthese explizit zu verhindern. Das Ableitungsprotokoll verfügt über Ziel-, Feld- und reservierte Namensprüfungen, und kein Name kann als ableitbar betrachtet werden.

## Sprachversionsmodell

Die Sprachversion verwendet das `0.N.P`-Format und die Sprachversion und die Paketversion werden in der aktuellen Version vor 1.0 nicht verwechselt.

Die Priorität ist wie folgt:

1. Dateivorderseite von `lang-version`.
2. `vy.toml` in `[package] lang-version`.
3. Die Standardsprachversion des Compilers.

Der Compiler verwaltet außerdem einen unterstützten Versionsverlauf. Der unterstützte Versionssatz bestimmt den rechtlichen Deklarationsbereich. Die neueste unterstützte Version ist die Obergrenze der Funktionalität. Die Standardsprachversion bestimmt nur, welche Version für nicht deklarierte Dateien verwendet wird.

## Beispiel für den Funktionszugriff

| Version | repräsentative Fähigkeit |
|---|---|
| 0.4 | const generische Argumente, inline for/while, asm |
| 0.6 | Vorschau der Effekthandler |
| 0.8 | deklaratives Makro |
| 0.11 | Abgeleitetes Protokoll |
| 0.14 | Variadische Generika |
| 0.15 | SIMD-Spurvektor |
| 0.17 | Verfeinerungstyp |
| 0.19 | Einheitliches aufrufbares Computermodell |
| 0.23 | Deklarativer Ressourcenzugriff |

Eine Vorschauversion wird nicht automatisch zur Standardversion, nur weil die Funktion implementiert ist. Sie sollten außerdem die Sprachversion und die Ausführungsdomänenfunktionen überprüfen, bevor Sie die Funktion verwenden.

Nächstes Kapitel, [Verstehen von crABI, Inline-Assembly und Low-Level-Grenzen](/docs/intermediate/interop).
