---
subtitle: Sprachhandbuch · Auswahl mit Ausdrücken treffen
---

# Treffen Sie Auswahlen mithilfe von Ausdrücken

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
