---
subtitle: Sprachhandbuch · Erstes Programm
---

# erstes Programm

Dieses Handbuch richtet sich an Leser, die vylang noch nicht kennen. Sie müssen lediglich eine `.vy`-Datei vorbereiten, um Ihr erstes Programm zu schreiben, auszuführen und zu verstehen.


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
