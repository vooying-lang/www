---
subtitle: Häufige Fehlercodes und Methoden zur Fehlerbehebung
intro: Verstehen Sie die Bedeutung häufiger Kompilierungsfehler und finden Sie Korrekturanweisungen anhand des Fehlercodes, der Position des Quellcodes und der Beschreibung.
points:
  - Lesen von Fehlercodes und Diagnoseorten
  - Fehlerbehebung bei Typ-, Parameter- und Ausleihproblemen
  - Identifizieren Sie die aktuellen Grenzen der Ausführungsfähigkeit
---

# Kompilieren Sie die Fehlerindextabelle

Kompilierungsfehler werden verwendet, um auf Stellen und Regeln im Quellcode hinzuweisen, die korrigiert werden müssen. Wenn ein Fehler auftritt, lesen Sie zunächst den Fehlercode, den Speicherort des Quellcodes und die folgenden Anweisungen und beginnen Sie dann mit der Fehlerbehebung beim ersten Fehler.

## Führen Sie statische Prüfungen durch

Nach der Änderung des Programmablaufs:

```bash
vyc check hello.vy
```

Durch statische Überprüfung werden Probleme mit Namen, Typen, Parametern, Eigentums- und Funktionsgrenzen gefunden, bevor das Programm ausgeführt wird. Wenn mehrere Fehler nacheinander auftreten, kann es sein, dass Folgefehler durch den ersten Fehler verursacht werden.

## Häufige Fehlercodes

| Fehlercode | mögliche Gründe | Untersuchungsrichtung |
|---|---|---|
| `E0322` | Verwendet den veralteten einheitlichen numerischen Typnamen | Verwenden Sie stattdessen Typen mit fester Breite wie `i64`, `u64`, `f64` |
| `E0316` | Die aufgerufene Methode wird vom Array oder Slice nicht unterstützt | Überprüfen Sie den Empfängertyp, den Methodennamen und die verfügbaren Schnittstellen |
| `E0318` | Dem Typ ist keine entsprechende Funktion zugeordnet oder die Aufrufparameter erfüllen nicht die Anforderungen. | Überprüfen Sie Typpfade, Funktionsnamen und Argumente |
| `E0202` | Die Anruftiefe überschreitet die sichere Obergrenze | Suchen Sie nach rekursiven Exits, Schleifenaufrufen und Deep-Task-Aufrufen |
| `E0344` | Die aktuelle Implementierung unterstützt die direkte Weitergabe von Aufzählungselementen über den Kanal nicht | Übergeben Sie stattdessen skalare Ergebnisse oder verwenden Sie indirekte Datenausdrücke |

Der Fehlercode hilft bei der Lokalisierung der Problemkategorie. Die vom Compiler bereitgestellten spezifischen Anweisungen und der Speicherort des Quellcodes sind die Hauptgrundlage für die Korrektur des Codes.

## Typkonflikt

Feste Breitenwerte werden nicht in allen Szenen automatisch untereinander konvertiert. Überprüfen Sie, ob die Variablenanmerkung, der Parametertyp und der Rückgabewert konsistent sind, und führen Sie eine explizite Konvertierung durch, wenn die Breite geändert werden muss.

Generische Funktionen müssen auch Trait-Einschränkungen erfüllen. Wenn ein Typ nicht an eine generische Schnittstelle übergeben werden kann, prüfen Sie, ob er über die für die Schnittstelle erforderliche Implementierung verfügt.

## Parameter und Funktionsaufrufe

Häufige Probleme bei Funktionsaufrufen sind fehlende erforderliche Parameter, falsche Reihenfolge der Parameter, falsche Schreibweise benannter Argumente und unvollständige zugehörige Funktionspfade.

Überprüfen Sie zunächst die Parameterliste anhand der Funktionsdefinition und bestätigen Sie dann, ob es sich bei dem Aufruf um eine freie Funktion, Methode oder zugehörige Funktion handelt. Beim Aufruf mit einem Funktionswert können sich die verfügbaren Argumentformen von denen bei einem direkten Aufruf unterscheiden.

## Eigentum und Kreditaufnahme

Die ursprüngliche Bindung kann nach dem Verschieben des Werts nicht weiter verwendet werden; Nur-Lese-Ausleihen und variable Ausleihen können nicht in Konflikt geraten. Wenn entsprechende Fehler auftreten, können Sie:

- Verkürzen Sie den Umfang der Kreditaufnahme.
- Passen Sie an, wo die Bewegung stattfindet.
- Explizit klonen, wenn unabhängige Werte benötigt werden.
- Ordnen Sie die Reihenfolge des Datenzugriffs neu.

`mut` erlaubt nur Bindungsänderungen und umgeht keine Verschiebungs- oder Ausleihregeln.

## Aktuelle Kapazitätsbeschränkungen

Einige Syntax- oder Datenformen sind nur in bestimmten Ausführungsmodi verfügbar. Die Abdeckung kann für `vyc check`, `vyc run` und `vyc exe` variieren.

Wenn Sie auf eine eindeutige Funktionsablehnung stoßen, sollten Sie den Datenausdruck oder die Ausführungsmethode entsprechend der Fehlerbeschreibung anpassen und den Fehler nicht ignorieren und mit der Ausführung fortfahren.

Kehren Sie zum [Sprachführer für Anfänger] (/docs/beginner/Language) zurück oder fahren Sie mit [Lerntests und Validierung] (/docs/beginner/testing) fort.
