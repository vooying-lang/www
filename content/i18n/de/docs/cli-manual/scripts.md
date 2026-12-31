---
subtitle: Befehlszeilenhandbuch · Skriptausführung und Parameter
---

# Skriptausführung und Parameter

```bash
vyc run task.vy input.txt --verbose
```

Die Parameter nach dem Skriptpfad werden über `args()` gelesen und der Skriptname wird nicht in die Parameterliste aufgenommen. Compiler-Parameter sollten vor dem Quellcodepfad platziert werden.

```vy
fn main() {
    println(args());
}
```

Derzeit ist Shebang-Line-Skipping implementiert; Implizite Ausführung nackter Dateien, stdin, `vyc run --native` und In-Process-`eval` werden weiterhin als Pläne gemäß `scripting.md` registriert und können nicht als aktuelle Verwendung geschrieben werden.
