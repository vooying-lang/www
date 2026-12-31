---
subtitle: Rekursive Typen, SIMD, verfeinerte Typen und Themenbereiche
intro: Erweiterte Typfunktionen für Datenmodellierung, numerische Berechnungen und Grenzverträge.
points:
  - Rekursive Datentypen und Multi-Payload-Aufzählungen
  - SIMD-Spurvektor
  - Verfeinerungsarten und Themenbereiche
---

# Erweiterter Typ

Zusätzlich zu grundlegenden Skalaren, Strukturen und Aufzählungen bietet vylang auch rekursive Datentypen, Multi-Load-Aufzählungen, SIMD-Lane-Vektoren, verfeinerte Typen und Themenfelder. Sie dienen der Datenmodellierung, numerischen Berechnungen bzw. Grenzverträgen.

> Inhalt basierend auf: `docs/grammar/lang/types-*.md`, `science-domains.md` und `docs/langver.md`.

## Rekursive Datentypen und Box

Rekursives ADT erfordert eine explizite Indirektionsebene, um das unendliche Layout zu durchbrechen. `Box<T>` stellt ein Heap-Handle bereit, das rekursiven Aufzählungen und rekursiven Strukturen eine endliche Größe ermöglicht.

Der Compiler prüft die Gültigkeit rekursiver Definitionen, anstatt während der Layoutberechnungsphase stillschweigend einen Überlauf auszulösen. Die Multi-Payload-Enumeration verwaltet die Konstruktion, das Layout und den Musterabgleich von Tags und mehreren Daten-Payloads auf einheitliche Weise.

## SIMD-Spurvektor

Vektortypen mit fester Breite sind ab Sprachversion 0.15 verfügbar:

```vy
let a: f64x4 = [1.0, 2.0, 3.0, 4.0];
let b = a * 2.0;
let lanes = a.to_array();
```

Die Typmatrix deckt `i8/u8/i16/u16/i32/u32/i64/u64/f32/f64` mit 64, 128, 256, 512 Bit Gesamtbreite ab. Element- und Breitenkombinationen außerhalb der Matrix werden explizit abgelehnt.

- Wenn Skalare mit Vektoren gemischt werden, werden Skalare automatisch verstreut.
- Der Vektorvergleich erzeugt eine stark typisierte Maske und nicht direkt einen Bool-Wert.
- Die Maske wird über `all()`, `any()`, `none()` und `blend()` verwendet.
- Unterstützt das Lesen und Schreiben von Spuren, Shuffle, Reverse, Reduction und Lane-by-Lane-Konvertierung.

Der Interpreter verwendet die spurweise Ausführung als semantische Basislinie. Die native Seite wählt Skalarisierung, SSE/AVX-Zerlegung oder den entsprechenden gepackten Pfad basierend auf Typ und Zielfunktionen aus. Das Vorhandensein einer bestimmten ISA kann nicht als für alle Hosts verfügbar angesehen werden.

## Verfeinerungstyp

Ab der Sprachversion 0.17 können Sie reine Boolesche Prädikate an Skalartypen anhängen:

```vy
type Pos = i64 where self > 0;
type Pct = i64 where self in 0..=100;
```

Der verfeinerte Typ entspricht dem Layout des Basistyps und es fallen keine zusätzlichen Kosten für die Erweiterung zum Basistyp an. Beim Betreten des verfeinerten Bereichs sind Grenzprüfungen erforderlich.

Die Überprüfung kann bei Parametereingabe, Rückgabe, Let-Bindung, Feldschreiben und `as`-Konvertierung erfolgen. Die hierarchische Beweiskette eliminiert beweisbare Prüfungen und behält die geprüfte Annahme bei, wenn sie nicht bewiesen werden kann.

`#[prove]` erfordert, dass alle Prüfpunkte innerhalb der Funktion zur Kompilierungszeit überprüfbar sind. Containerelemente, Neuzuordnung, crABI und andere ungeöffnete Formulare werden ausdrücklich abgelehnt.

## Themenbereich

`with mathematics/physics/chemistry` bietet einen Domäneneintrag für die Themenberechnung. Betreff-Domänendeklarationen, DomainOp-Registrierungen, Funktionen, Versionen und Fallbacks gehen alle in die Paketschnittstelle ein und bilden einen Fingerabdruck.

Die aktuelle Implementierung und die Zielplanung müssen getrennt werden: CPU-Simulation, normale Bibliothek, native DomainOp und reale Geräteausführung sind unterschiedliche Zustände und sollten in Verbindung mit `docs/capability-matrix.md` beurteilt werden.

Nächstes Kapitel, [Attribute und Sprachversionen verstehen](/docs/intermediate/attributes).
