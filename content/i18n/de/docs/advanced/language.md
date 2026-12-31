---
subtitle: Semantische Regeln, Typgrenzen und Ausführungsmöglichkeiten
intro: "Von Quellcoderegeln bis hin zu Ausführungsergebnissen: Analysieren Sie Typ, Eigentümer, Sprachversion und Leistungsgrenzen umfassend."
points:
  - Analysieren Sie Quellcoderegeln und Ausführungsdomänen
  - Typ- und Eigentumsgrenzen verstehen
  - Prüfen Sie den Nachweis der aktuellen Kompetenz
---

# Sprachführer

In diesem Leitfaden werden Sprachregeln aus der Perspektive eines vollständigen Programms untersucht: In welcher Sprachversion befindet sich der Quellcode, wie Typen und Eigentümer Vorgänge einschränken und wie ein Codeabschnitt ausgeführt werden kann, um konsistente Ergebnisse zu erzielen.

## Die Sprachversion ist der Quellcodevertrag

Die Sprachversion bestimmt die im Quellcode verwendeten Regeln. Es ist nicht dasselbe Konzept wie die Paketversion und die Compilerversion. Dateien können mit frontmatter ihre eigene Sprachversion deklarieren:

```vy
--- vy
lang-version = "0.3.0"
---

fn main() {
    println("Hello, vylang!");
}
```

Deklarationen auf Dateiebene haben in `vy.toml` Vorrang vor Standardeinstellungen auf Paketebene. Die Compiler-Standardversion wird verwendet, wenn sie nicht deklariert ist. Bei der Analyse von projektübergreifendem Code sollten Sie zunächst die jeweiligen Sprachversionen bestätigen und anschließend feststellen, ob Syntax und Verhalten konsistent sind.

## Allgemeine Einschränkungsverfahren eingeben, verschieben und ausleihen

Typen mit fester Breite geben den Darstellungsbereich von Werten an, und Operationen über Breiten hinweg erfordern eine explizite Konvertierung. Generische Gene unterliegen nach der Instanziierung einer konkreten Typprüfung, und Merkmalseinschränkungen schränken die verwendbaren Implementierungen ein.

Nichtskalare Werte werden standardmäßig verschoben. Nach der Eigentumsübertragung kann die ursprüngliche Bindung nicht weiter verwendet werden; `&T` drückt die schreibgeschützte Ausleihe aus, und `&mut T` drückt die variable Ausleihe aus. Der Compiler analysiert die Quelle und den gültigen Bereich von Referenzen und lehnt Code ab, der zu fehlenden Zugriffen oder widersprüchlichen Ausleihen führen könnte.

`mut` ist nur berechtigt, die aktuelle Bindung zu ändern und ändert nicht die Bewegungsregeln. Wenn unabhängige Werte erforderlich sind, wird das Kopierverhalten durch den Typ `clone()` definiert. Das Klonen eines gemeinsam genutzten Handles ist nicht gleichbedeutend mit einer tiefen Kopie der darin enthaltenen Daten.

## Nullsicherheit und Ausfall gehören zu Typverträgen

Die Sprache verfügt über keine Nullable-Referenzen. Der Ausdruckswert `Option<T>` fehlt möglicherweise und die Operation des Ausdrucks `Result` schlägt möglicherweise fehl. Der Aufrufer muss dies explizit über `match`, `?` usw. verarbeiten.

Risiken wie Indizes, Null-`pop`, Überläufe usw. werden durch statische Prüfungen oder deterministische Laufzeitfehler behandelt. Bei der Analyse des Funktionsverhaltens sollten diese Ergebnisse zusammen mit normalen Rückgabewerten in das Schnittstellenverständnis einfließen.

## Die Recyclingpolitik ändert nichts an den Sicherheitsregeln

Die drei Wiederherstellungsgetriebe `auto`, `explicit` und `off` teilen sich Eigentums- und Kreditaufnahmedisziplinen. Stalls ändern die Art und Weise, wie Ressourcen recycelt werden, deaktivieren die Typprüfung nicht und lassen keine ungültigen Verweise zu.

Die `off`-Datei deaktiviert den Garbage-Collection-Dienst und lehnt die Typfamilie `Gc` explizit ab. Bei der Auswahl einer Ausrüstung müssen Sie gemeinsam genutzte Datentypen, deterministische Anforderungen und die Zielausführungsumgebung berücksichtigen.

## Überprüfen Sie die aktuellen Ausführungsmöglichkeiten

Derselbe Quellcode kann statisch überprüft, interpretiert oder nativ kompiliert werden. Der Umfang der Unterstützung für jede Implementierungsmethode muss durch den Nachweis tatsächlicher Fähigkeiten bestätigt werden, und geplante Fähigkeiten können nicht als aktuelles Verhalten angesehen werden.

```bash
vyc check app.vy
vyc run app.vy
vyc exe app.vy
```

Wenn Sie Unterschiede zwischen den Ausführungsmethoden feststellen, grenzen Sie zunächst den Umfang des Quellcodes ein und überprüfen Sie dann die Sprachversion, die Typ- und Entlehnungsregeln, den Recyclinggrad und die aktuelle Funktionsbeschreibung.

Das nächste Kapitel, [Ausführliche Kompilierungszeit und Makros] (/docs/advanced/comptime); Sie können auch mit [Die Compiler-Architektur verstehen] (/docs/advanced/architecture) fortfahren.
