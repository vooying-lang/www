---
subtitle: Kompilieren Sie die Fehlerindextabelle. · Führen Sie statische Prüfungen durch
---

# Führen Sie statische Prüfungen durch

Kompilierungsfehler werden verwendet, um auf Stellen und Regeln im Quellcode hinzuweisen, die korrigiert werden müssen. Wenn ein Fehler auftritt, lesen Sie zunächst den Fehlercode, den Speicherort des Quellcodes und die folgenden Anweisungen und beginnen Sie dann mit der Fehlerbehebung beim ersten Fehler.


Nach der Änderung des Programmablaufs:

```bash
vyc check hello.vy
```

Durch statische Überprüfung werden Probleme mit Namen, Typen, Parametern, Eigentums- und Funktionsgrenzen gefunden, bevor das Programm ausgeführt wird. Wenn mehrere Fehler nacheinander auftreten, kann es sein, dass Folgefehler durch den ersten Fehler verursacht werden.
