---
subtitle: "Eine Toolchain für den gesamten Ablauf: Ein-Zeilen-Installation, vorkompilierte Binärdateien und Build aus dem Quellcode."
---

# Toolchain

> Die Vorschauversion befindet sich noch in Entwicklung und ist nur für das Lernen oder das Testen der Syntax gedacht. Zum Fixieren einer Version geben Sie die Versionsnummer am Ende des Befehls an.

## Installation & Update in einer Zeile

Wie bei Rust erfolgt die Installation über ein Shell-Skript: **Installation und Update nutzen denselben Befehl**. Einmal ausführen installiert die Toolchain; erneutes Ausführen aktualisiert direkt auf die neueste Vorschauversion, ganz ohne manuelle Deinstallation. Das Skript erkennt Betriebssystem und CPU-Architektur automatisch.
```bash
curl --proto '=https' --tlsv1.2 -sSfL https://raw.githubusercontent.com/vooying-lang/vyc_preview/main/install.sh | sh
```

Standardmäßig wird nach `~/.local/bin` installiert. Falls `vyc` nicht gefunden wird, fügen Sie `export PATH="$HOME/.local/bin:$PATH"` zu `~/.bashrc` oder `~/.zshrc` hinzu.

Zum Installieren oder Zurücksetzen auf eine bestimmte Version (z. B. `0.27`) übergeben Sie `--version` nach der Pipe:
```bash
curl --proto '=https' --tlsv1.2 -sSfL https://raw.githubusercontent.com/vooying-lang/vyc_preview/main/install.sh | sh -s -- --version 0.27
```

## Installation über Binärdatei

Sie können die Binärdateien auch manuell von der Releases-Seite von [vooying-lang/vyc_preview](https://github.com/vooying-lang/vyc_preview) herunterladen und in ein Verzeichnis in Ihrem `PATH` legen. Die Dateinamen folgen **Betriebssystem + CPU-Architektur**:

| Betriebssystem | CPU-Architektur | Binärdatei |
|---|---|---|
| Linux | x86_64 | `vyc-x86_64-unknown-linux-gnu` |
| Linux | aarch64 / ARM64 | `vyc-aarch64-unknown-linux-gnu` |
| macOS | Apple Silicon (arm64) | `vyc-aarch64-apple-darwin` |
| macOS | Intel (x86_64) | `vyc-x86_64-apple-darwin` |
| Windows | x86_64 | `vyc-x86_64-pc-windows-msvc.exe` |

> Vollständig unterstützt ist derzeit **Linux x86-64**. Alle anderen Kombinationen sind geplante Ziele; prüfen Sie auf der Releases-Seite, welche Dateien tatsächlich hochgeladen sind.

Verschieben Sie die Datei unter Linux x86-64 nach dem Download nach `~/.local/bin` und machen Sie sie ausführbar:
```bash
mkdir -p ~/.local/bin
mv ~/Downloads/vyc-x86_64-unknown-linux-gnu ~/.local/bin/vyc
chmod +x ~/.local/bin/vyc
```

Installation prüfen:
```bash
vyc --version
```

## Kernbefehle

### `vyc run`

**Idee, sofort ausführen.**

Im Skriptmodus werden Anweisungen der obersten Ebene in der Reihenfolge ausgeführt, in der sie geschrieben wurden. Wenn main vorhanden ist, wird es anschließend aufgerufen. Geeignet für schnelle Verifizierung, automatisierte Skripte und Sprachexperimente.

```bash
vyc run hello.vy
```

- Aussage der obersten Ebene
- Skriptparameter args()
- Gemeinsames Sprach-Frontend

### `vyc check`

**Fehler, stoppt vor der Ausführung.**

Führen Sie Namensauflösung, Typprüfung und statische semantische Analyse durch. Das einheitliche Diagnosesystem ermöglicht es, dass Probleme eindeutige Standorte, Fehlercodes und Korrekturhinweise haben.

```bash
vyc check hello.vy
```

- Überprüfung des Typs mit fester Breite
- Eigentums- und Kreditanalyse
- Strukturierte Diagnose

### `vyc exe`

**Quellcode, direkt in den nativen Code.**

Generieren Sie natives ELF durch vollständige Mittelbereichsoptimierung und Maschinencode-Pipeline. Selbst erstellte Montage- und Verknüpfungsmöglichkeiten, ohne auf externe Monteure angewiesen zu sein.

```bash
vyc exe --gc=auto hello.vy
```

- Einheimischer ELF
- Parallele Codegenerierung
- Dreistufige Speicherstrategie

### `vy build`

**Von einer einzelnen Datei bis hin zu einem kompletten Projekt.**

Ein projektorientiertes Build-Portal, das Arbeitsbereiche, Pfadabhängigkeiten, deterministische Aufgabenorchestrierung und inhaltsadressiertes Caching unterstützt.

```bash
vy build -R
```

- Arbeitsplatzanordnung
- Delta-Cache
- Reproduzierbare Bauweise

### Zwei Workflows, eine Implementierung

`vyc` ist auf Kompilierungs- und Einzeldatei-Tools ausgerichtet, und `vy` ist auf die Projektkonstruktion ausgerichtet. Die beiden teilen sich Build-Optionen und Ausführungseinträge, um semantische Abweichungen zwischen verschiedenen Befehlen zu vermeiden.

## Aus dem Quellcode bauen

Der aktuelle Compiler wird mit der Rust-Toolchain erstellt. Beginnen Sie nach dem Klonen oder Eingeben des vylang-Projektverzeichnisses mit dem Quellcode.

**Umgebung:** Rust-Toolchain · Linux x86-64

```bash
cargo build --release
```

```vy
fn main() {
    println!("Hello, vylang!");
}
```

```bash
./target/release/vyc run hello.vy
./target/release/vyc exe hello.vy
```

[Sehen Sie sich die vollständige technische Dokumentation an](/docs)

## Häufige Fragen

Über Sprachpositionierung, Sicherheitsmodell und aktuelle Implementierungsgrenzen.

### Welche Beziehung besteht zwischen vylang und Rust und C++?

vylang ist eine unabhängig entwickelte Systemprogrammiersprache, kein Frontend für Rust oder C++. Es legt auch großen Wert auf Speichersicherheit und native Leistung, ist jedoch unabhängig von Syntax, Typen, Kompilierungspipeline und Laufzeit konzipiert. Der aktuelle Compiler ist in Rust implementiert und das Endziel besteht darin, vylang zum Abschließen des Bootstrappings zu verwenden.

### Kann die Speichersicherheit nach dem Ausschalten von GC weiterhin gewährleistet werden?

Für die drei Zahnräder gelten dieselben statischen Eigentums- und Ausleihregeln. --gc=off schaltet lediglich den Laufzeit-GC-Dienst aus. Normalwerte werden so früh wie möglich freigegeben und freier Speicher wiederverwendet. Die Typ- oder Leihprüfung wird dadurch nicht deaktiviert. Die Gc-Familie wird in dieser Einstellung vom Compiler explizit abgelehnt.

### Ist vylang auf ein externes Kompilierungs-Backend oder einen Assembler angewiesen?

Nicht abhängig. Die aktuelle native Pipeline umfasst lexikalische Analyse, Syntaxanalyse, Typ- und Borrow-Prüfung, Optimierung, Maschinencode und ELF-Generierung. Selbst erstellte Montage- und Verknüpfungsmöglichkeiten sind eines der Kernkonzepte des Projekts.

### Auf welchen Plattformen ist es jetzt verfügbar?

Die aktuelle vollständige Implementierung zielt auf Linux x86-64 ab. Andere Architekturen, freistehende, eingebettete und weitere Betriebssysteme sind registrierte Zielsysteme und nachfolgende Implementierungsrouten und werden auf der offiziellen Website nicht als bereits verfügbar angegeben.

### Ist vylang für Skripte oder große Projekte geeignet?

Beide Arbeitsabläufe sind in das Design integriert: vyc run bietet eine einfache Skriptausführung, vyc exe generiert native Programme und vy build ist für Arbeitsbereich, Abhängigkeiten und reproduzierbare Builds verantwortlich. Das Projekt befindet sich noch in der Entwicklung und sollte auf Grundlage des aktuellen Implementierungsumfangs evaluiert werden, bevor es für den Einsatz in einer Produktionsumgebung ausgewählt wird.
