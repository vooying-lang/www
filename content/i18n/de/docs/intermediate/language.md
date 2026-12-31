---
subtitle: Typsysteme, Mustervergleich und aufrufbare Werte
intro: Kombinieren Sie zusätzlich zur grundlegenden Syntax Generika, Merkmale, Aufzählungen, Abschlüsse und Ausdrucksmöglichkeiten auf Anweisungsebene.
points:
  - Generika und Eigenschaften kombinieren
  - Organisieren Sie Zweige mithilfe von Mustervergleichen
  - Funktionswerte und Grenzen der Ausführungsfähigkeit verstehen
---

# Sprachführer

Dieses Handbuch richtet sich an Leser, die bereits grundlegende Programme schreiben können, und konzentriert sich auf die Kombination von Ausdrücken, Generika, Merkmalen, Aufzählungen und aufrufbaren Werten in wiederverwendbaren Programmstrukturen.

## Organisieren Sie Berechnungen mit Ausdrücken

`if`, `match` und `loop` können alle Werte erzeugen. Der Ausdruck am Ende der Funktion wird direkt zum Rückgabewert, sodass Verzweigungen und Berechnungen in derselben Ebene geschrieben werden können:

```vy
fn fib(n: i64) -> i64 {
    if n < 2 { n } else { fib(n - 1) + fib(n - 2) }
}
```

`guard` eignet sich zum Ausschließen von Bedingungen, die den Funktionseintrag nicht erfüllen, sodass die Hauptlogik klar bleibt:

```vy
guard valid(input) else {
    return;
}
```

## Generics und Typbeschränkungen

Generics ermöglichen die Anwendung derselben Definition auf mehrere konkrete Typen unter Beibehaltung der Überprüfungen zur Kompilierungszeit:

```vy
fn identity<T>(value: T) -> T { value }

let number = identity::<i64>(42);
let text = identity("vylang");
```

Verwenden Sie Merkmale, wenn Sie gemeinsame Fähigkeiten ausdrücken müssen. Generische Einschränkungen werden während der Instanziierung überprüft, und Typen, die die Einschränkungen nicht erfüllen, können nicht in die entsprechende Funktion oder Datenstruktur eingegeben werden.

Generische Funktionen, Strukturen, Aufzählungen und Impl erzeugen alle konkrete Instanzen. `dyn Trait` wird für Objekte verwendet, die zur Laufzeit mit unterschiedlichen Implementierungen verarbeitet werden müssen; Die anwendbaren Szenarien und Einschränkungen der beiden Methoden sind unterschiedlich.

## Verarbeitung von Datenstrukturen mit Mustervergleich

`match` kann die Aufzählungsnutzlast und die Strukturfelder zerlegen und die Datenform und Verarbeitungszweige zusammenfügen:

```vy
enum Shape {
    Circle(f64),
    Rect { w: f64, h: f64 },
}

fn area(shape: Shape) -> f64 {
    match shape {
        Shape::Circle(r) => 3.141592 * r * r,
        Shape::Rect { w, h } => w * h,
    }
}
```

`Option<T>` und `Result` werden auf die gleiche Weise behandelt, sodass Abwesenheits- und Fehlerinformationen im Typ explizit angegeben werden.

## Funktionen, Abschlüsse und aufrufbare Werte

Sowohl Funktionen als auch Abschlüsse können als Wert übergeben werden. Abschlüsse können Werte in ihrer Umgebung erfassen und eignen sich zur Übergabe von Verhalten an Schnittstellen wie Sortierung, Traversierung oder asynchrone Aufgaben.

Standardparameter, benannte Argumente und nachgestellte Lambdas können sich wiederholende Boilerplates reduzieren; Wenn Sie diese Funktionen nutzen, sollten Sie dennoch die Parameterbedeutungen und Erfassungsbeziehungen klar halten.

## Ausdrucksfähigkeit auf Aussageebene

`for x, i in xs` kann gleichzeitig Elemente und Indizes abrufen. Typen mit dem `next`-Protokoll können ebenfalls an der Iteration teilnehmen. Die String-Interpolation verwendet `f"...{expr}..."`.

Grammatik kann analysiert werden, aber das bedeutet nicht, dass jede Ausführungsmethode die gleiche Fähigkeit unterstützt. Wenn native Ausgabe oder andere Ausführungsdomänen betroffen sind, sollte auch die aktuelle Funktionsbeschreibung überprüft werden.

Nächstes Kapitel, [Ein tiefer Einblick in Generika und Merkmale](/docs/intermediate/generics). Häufig verwendete Typen und Module finden Sie im unabhängigen [Standardbibliothekshandbuch](/docs/standard-library).
