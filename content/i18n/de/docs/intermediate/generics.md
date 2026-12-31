---
subtitle: Monomorphismus, Abhängigkeiten und dynamischer Versand
intro: Vollständige Verwendung und Grenzen von Typparametern, Const-Generika, Parameterpaketen, Traits und Dyn-Traits.
points:
  - Allgemeiner Monomorphismus
  - Eigenschaften und verwandte Elemente
  - Statischer Versand und dynamisches Merkmal
---

# Generika und Merkmale

Generics ermöglichen es Datenstrukturen, Funktionen und Implementierungen, denselben Definitionssatz wiederzuverwenden und gleichzeitig Typen mit fester Breite und statische Prüfungen beizubehalten. vylang generiert während der Typprüfungsphase bestimmte Instanzen, und die anschließende Kompilierung verarbeitet nur diese Instanzen, ohne Generika in untypisierte Laufzeitcontainer zu löschen.

> Inhaltliche Basis: `docs/grammar/lang/generics.md`, `trait-*.md`, `docs/capability-matrix.md`.

## Geben Sie Parameter und Einschränkungen ein

Generische Parameter werden mit spitzen Klammern deklariert und Einschränkungen können in Parameter oder `where`-Klauseln geschrieben werden. Typparameter können Standardwerte haben und Funktionen, Strukturen, Aufzählungen, Typaliase und Impl können alle generische Werte verwenden.

```vy
fn identity<T>(value: T) -> T { value }

let a = identity::<i64>(42);
let b = identity("vylang");
```

Bei der Instanzableitung wird expliziten Argumenten Vorrang eingeräumt, gefolgt von der Verwendung von Typanmerkungen und schließlich der Ableitung basierend auf tatsächlichen Parametern und Feldwerten. Wenn notwendige Informationen fehlen oder Einschränkungen nicht erfüllt sind, wird der Compiler sie explizit zurückweisen.

## Monomorphismus

`vyc check` generiert strukturierte Instanzschlüssel für Definitionen und geordnete Argumente, klont dann die Vorlage und ersetzt sie. `Foo<3>` und `Foo<4>` sind unterschiedliche Typen, und die generische Struktur erhält auch ihre eigenen Layout- und Forminformationen.

- Generische Funktionen und Methoden erzeugen konkrete Instanzen.
- Assoziationstypen werden durch ein bestimmtes Selbst normalisiert.
- Die Standardmethode wird entsprechend der Impl-Umgebung generiert.
- Das rekursive Abrollen von Instanzen hat feste Punkte und Budgetbeschränkungen, um eine unendliche Materialisierung zu vermeiden.

## Const generisch

Mit `const N: usize` können Werte Teil des Typs sein. Als Argumente sind ganze Zahlen, boolesche Werte, Zeichenliterale und eingeschränkte konstante Ausdrücke zulässig, Gleitkomma- und String-Argumente werden derzeit explizit abgelehnt.

Das Sprachversionstor des tatsächlichen Parameters Const ist 0,4; Das Gate-Verhalten auf beiden Seiten der Deklaration und des Aufrufs basiert auf `docs/langver.md`.

## Variadische Generika

Typparameterpakete sind seit Sprachversion 0.14 verfügbar:

```vy
fn apply<R, ...Ts>(f: fn(Ts...) -> R, ...args: Ts) -> R { f(args...) }
struct V<...Ts> { vals: Ts }
```

Das Parameterpaket muss das letzte und höchstens eins sein. Das Paket wird in der Instanz zu einem Tupel normalisiert. `Ts...` wird nur an der zulässigen Typlistenposition erweitert, und die Wertbiterweiterung erfordert den entsprechenden Tupelwert.

## Eigenschaften und verwandte Elemente

Merkmale beschreiben gemeinsame Funktionen und können Methoden, zugehörige Typen, zugehörige Konstanten und Standardimplementierungen umfassen. Generische Merkmale sind sowohl am Monomorphismus als auch am Impl beteiligt, und handgeschriebene inhärente oder explizite Impl-Methoden haben Vorrang vor Standardmethoden.

Merkmalsaliase können vorhandene Merkmale bilden, aber keine impliziten Ziele sein; Alias-Ringe und Supertrait-Ringe werden überprüft.

## Statischer Versand und dynamisches Merkmal

Der statische Versand wird zur Kompilierzeit implementiert und eignet sich für eine Nullkosten-Abstraktion. `dyn Trait` verwendet Fettwerte zum Übertragen von Daten und virtuellen Tabelleninformationen, was für Szenarien geeignet ist, die heterogene Objekte erfordern.

- `is` kann zur Laufzeittypprüfung von Dyn-Receivern verwendet werden.
- Es gibt explizite Einschränkungen hinsichtlich der Objektsicherheit, des Zwanges und der verfügbaren Hilfsmittel.
- SPIR-V, Bare und andere Ausführungsdomänen von dyn Trait bieten unterschiedliche Unterstützungsstufen, daher sollten Sie die Funktionsmatrix überprüfen.

Nächstes Kapitel, [Grundlegendes zur Speicherverwaltung](/docs/intermediate/memory).
