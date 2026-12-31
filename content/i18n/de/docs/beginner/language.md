---
subtitle: Erste Prozeduren, Ausdrücke und Grundtypen
intro: Beginnen Sie mit dem ersten Programm und verstehen Sie Dateieinträge, Ausdrücke, Typen mit fester Breite und den grundlegenden Mustervergleich.
points:
  - Schreiben Sie Ihr erstes Programm und führen Sie es aus
  - Verwendung von Ausdrücken und Grundtypen
  - Aufzählungen, Nullwerte und Fehler verstehen
---

# Sprachführer

Dieses Handbuch richtet sich an Leser, die vylang noch nicht kennen. Sie müssen lediglich eine `.vy`-Datei vorbereiten, um Ihr erstes Programm zu schreiben, auszuführen und zu verstehen.

## erstes Programm

Neues `hello.vy`:

```vy
fn main() {
    println("Hello, vylang!");
}
```

`fn` deklariert eine Funktion, `main` ist der Programmeinstiegspunkt und `println` gibt eine Textzeile an das Terminal aus. Führen Sie den folgenden Befehl aus:

```bash
vyc run hello.vy
```

Wenn Sie native Programme generieren müssen, verwenden Sie:

```bash
vyc exe hello.vy
```

## Werte, Variablen und Typen

Verwenden Sie `let`, um den Wert zu benennen. Der Compiler kann normalerweise auf den Typ schließen oder ihn explizit schreiben:

```vy
let count: i64 = 21;
let doubled = count * 2;
println(doubled);
```

Lernen Sie im Anfängerstadium zunächst diese gängigen Typen kennen:

| Typ | verwenden | Beispiel |
|---|---|---|
| `i64` | 64-Bit-Ganzzahl mit Vorzeichen | `42` |
| `f64` | 64-Bit-Gleitkommazahl | `3.14` |
| `bool` | Bedingtes Urteil | `true`、`false` |
| `char` | einzelnes Zeichen | `'v'` |
| `str` | Text | `"hello"` |

Numerische Werte unterschiedlicher Breite erfordern eine explizite Konvertierung, und der Compiler ändert die Art und Weise, wie der Wert dargestellt wird, nicht stillschweigend.

## Treffen Sie Auswahlen mithilfe von Ausdrücken

`if` kann nicht nur Ausführungszweige steuern, sondern auch direkt einen Wert generieren. Ein Ausdruck ohne Semikolon am Ende einer Funktion gibt das Ergebnis zurück:

```vy
fn absolute(value: i64) -> i64 {
    if value < 0 { -value } else { value }
}

fn main() {
    println(absolute(-42));
}
```

Dieses Programm gibt `42` aus. `-> i64` bedeutet, dass die Funktion einen `i64`-Wert zurückgibt.

## Verwenden Sie Aufzählungen, um unterschiedliche Situationen auszudrücken

Aufzählungen fügen einen expliziten Satz von Möglichkeiten in denselben Typ ein und `match` behandelt sie separat:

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

`match` prüft, ob alle Situationen ein Ziel haben und zur Beschreibung von Form, Zustand und Ergebnis geeignet sind.

## Nullwerte und Fehler

vylang hat keine Nullable-Referenz. Verwenden Sie `Option<T>`, wenn der Wert möglicherweise nicht vorhanden ist, und `Result`, wenn der Vorgang möglicherweise fehlschlägt. Nach dem Lesen des ersten Elements einer Liste können beispielsweise zwei Fälle explizit behandelt werden:

```vy
match values.first() {
    Some(value) => println(value),
    None => println("empty"),
}
```

Nächstes Kapitel, [Funktionen und Abschlüsse lernen](/docs/beginner/functions).
