---
subtitle: vyc, vy und reproduzierbare Builds
intro: Behandelt Skriptausführung, statische Prüfung, native Ausgabe, Projektvoreinstellungen, Arbeitsbereiche und Caching.
points:
  - Befehle ausführen und überprüfen
  - Erstellen Sie Voreinstellungen
  - Arbeitsbereich und inhaltsadressiertes Caching
---

# Werkzeuge erstellen

`vyc` ist der Einstieg zu Compilern und Single-File-Tools, während `vy` auf Projektkonstruktion und Paketverwaltung ausgerichtet ist. Die beiden entwickeln sich im selben Lager und in derselben Version. `vy` verwendet die Konstruktion und Cache-Implementierung über die Compiler-Bibliotheksschnittstelle wieder, anstatt den `vyc`-Unterprozess zu starten oder die Kompilierungspipeline zu duplizieren.

> Inhalt basierend auf: `docs/build.md`, `docs/scripting.md`, `docs/grammar/toolchain/` und `docs/size.md`. In diesem Kapitel wird nur die aktuelle Implementierung als verfügbare Befehle aufgeführt und die Planungsfunktionen werden separat erläutert.

## Schnelle Überprüfung des aktuellen Befehls

| Befehl | verwenden | Aktueller Stand |
|---|---|---|
| `vyc run file.vy` | Ausführung des Tree-Traversal-Interpreters | Realisiert |
| `vyc check file.vy` | Statische Semantikprüfung | Realisiert |
| `vyc exe file.vy` | Generieren Sie natives ELF | Realisiert |
| `vyc build` | Einzelne Datei und kompatibler Build-Eintrag | Realisiert |
| `vy build` | Arbeitsbereich und Projektbau | Implementiert, Registry-Pull wurde noch nicht implementiert |
| `vy test` | Datei- oder Arbeitsbereichstest | Entsprechende vertikale Schnitte wurden realisiert |

## Skriptausführung und Parameter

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

## Statische Prüfung und native Ausgabe

```bash
vyc check hello.vy
vyc exe --gc=auto hello.vy
```

`check` und `exe` verwenden denselben Falt-/Prüfpfad wieder. Die native Ausgabe unterliegt weiterhin Optimierungen, Drops, Effekten, Coroutinen, Schutzmaßnahmen und dualen Backend-Pipelines.

## Projektaufbau und Voreinstellungen

```bash
vy build -D
vy build -R
vy build -Rs
vy build -Rf
vy build -Rsmall
```

| Standard | Position |
|---|---|
| `-D` | Debuggen, Iterationsgeschwindigkeit priorisieren; wird deutlich vor der Verschlechterung des Kreditschecks warnen |
| `-R` / `-Rs` | ReleaseSafe bewahrt vollständig geprüfte Produktionssicherheitsdateien auf |
| `-Rf` | ReleaseFast, schließen Sie die entsprechende Prüfung explizit |
| `-Rsmall` | ReleaseSmall, ausgerichtet auf die Optimierung des Endproduktvolumens |

Das Produkt wird wie konfiguriert in `target/<档>/<name>` geschrieben. Benutzerdefinierte Profil-, Optimierungs-, Inspektions- und Volumenparameter werden von `vy` und `vyc build` gemeinsam genutzt.

## Arbeitsbereich und Abhängigkeiten

`vy.toml`, Quellcode und optional `vy.lock` bilden das Projekt. Arbeitsbereichsmitglieder werden deterministischen Aktions-DAGs zugeordnet und Abhängigkeiten werden vor Verbrauchern ausgeführt. Dieselbe Abhängigkeitswelle kann parallel ausgeführt werden und die Ergebnisse werden weiterhin in einer deterministischen Reihenfolge aggregiert.

Die Paketidentitäten, Schnittstellen und Quellcode-Snapshots, von denen der Pfad abhängt, werden in den Build-Fingerabdruck eingegeben. Registry-Pulls, `build.vy` und Inkremente auf semantischer Ebene sind derzeit noch unvollständig.

## Caching und Reproduzierbarkeit

Inhaltsschlüssel kodieren Aktionstypen, Paketidentitäten, Buildziele, Compiler-Fakten, Optionen und Quell-/Asset-Snapshots in eindeutige Bezeichner. Der Quellcode und die statischen Assets bilden beim ersten Lesen einen festen Snapshot, um Inkonsistenzen zwischen dem Syntaxbaum und dem Fingerabdruck zu vermeiden, die durch Festplattenänderungen während des Builds verursacht werden.

Cache-Objekte verfügen über Formatversionen und Integritätsprüfungen; Illegale oder beschädigte Objekte können nicht als gültige Produkte verwendet werden und das Rollback-Verhalten wird entsprechend bestimmten Cache-Stufen durchgeführt.

Nächster Schritt: [Testen und Verifizieren lernen](/docs/beginner/testing).
