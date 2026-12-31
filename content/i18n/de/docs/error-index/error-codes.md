---
subtitle: Indextabelle für Kompilierungsfehler · Häufige Fehlercodes
---

# Häufige Fehlercodes

| Fehlercode | mögliche Gründe | Untersuchungsrichtung |
|---|---|---|
| `E0322` | Verwendet den veralteten einheitlichen numerischen Typnamen | Verwenden Sie stattdessen Typen mit fester Breite wie `i64`, `u64`, `f64` |
| `E0316` | Die aufgerufene Methode wird vom Array oder Slice nicht unterstützt | Überprüfen Sie den Empfängertyp, den Methodennamen und die verfügbaren Schnittstellen |
| `E0318` | Dem Typ ist keine entsprechende Funktion zugeordnet oder die Aufrufparameter erfüllen nicht die Anforderungen. | Überprüfen Sie Typpfade, Funktionsnamen und Argumente |
| `E0202` | Die Anruftiefe überschreitet die sichere Obergrenze | Suchen Sie nach rekursiven Exits, Schleifenaufrufen und Deep-Task-Aufrufen |
| `E0344` | Die aktuelle Implementierung unterstützt die direkte Weitergabe von Aufzählungselementen über den Kanal nicht | Übergeben Sie stattdessen skalare Ergebnisse oder verwenden Sie indirekte Datenausdrücke |

Der Fehlercode hilft bei der Lokalisierung der Problemkategorie. Die vom Compiler bereitgestellten spezifischen Anweisungen und der Speicherort des Quellcodes sind die Hauptgrundlage für die Korrektur des Codes.
