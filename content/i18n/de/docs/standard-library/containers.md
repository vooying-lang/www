---
subtitle: Standardbibliothek · Gemeinsame Container
---

# Gemeinsame Container

Die Standardbibliothek bietet allgemeine Container, Textverarbeitung, Mathematik, Datei- und Systemfunktionen. Der Bibliothekstyp kann direkt verwendet werden, und die nach Modulen organisierten Funktionen werden über den Modulnamen aufgerufen, ohne dass `use std` zusätzlich geschrieben werden muss.


| Typ | verwenden |
|---|---|
| `Vec<T>` | Eine Reihe von Werten desselben Typs, die wachsen können |
| `String` | UTF-8-Text, der wachsen kann |
| `HashMap<K, V>` | Finden Sie den entsprechenden Wert anhand des Schlüssels |
| `HashSet<T>` | Speichern Sie eindeutige Werte |
| `Deque<T>` | Unterstützt Lese- und Schreibsequenzen von beiden Seiten |

`Option<T>` wird für Ausdruckswerte verwendet, die möglicherweise fehlen, und `Result` wird für Ausdrucksoperationen verwendet, die möglicherweise fehlschlagen. Beim Lesen eines Containers oder einer Datei sollten diese Fälle basierend auf dem Schnittstellenrückgabetyp behandelt werden.
