---
subtitle: Öffnen Sie das Terminal, kopieren Sie ein paar Befehlszeilen und schon können Sie Vooying Language ohne Vorkenntnisse installieren.
intro: Verwenden Sie die Befehlszeile, um die Installation abzuschließen, zu überprüfen und das erste Programm auszuführen.
points:
  - So öffnen Sie ein Terminal in drei Hauptsystemen
  - Ein-Klick-Skript vs. manuelle Binärinstallation
  - PATH-Konfiguration und erstes Programm
---

# Installieren Sie Vooying Language

Für die Installation der Vooying Language-Toolchain ist lediglich ein „Terminal“-Fenster erforderlich. Jeder Schritt unten enthält Befehle und Darstellungen. Kopieren Sie sie einfach, fügen Sie sie ein und drücken Sie die Eingabetaste.

Sie können auch zuerst zur [Tools-Seite](/tooling) gehen, um die Installationspakete und Versionen jeder Plattform zu überprüfen. Wenn Sie die Befehlszeile verwenden möchten, um dies mit einem Klick zu tun, schauen Sie einfach nach unten.

## Schritt 1: Öffnen Sie Ihr Terminal

„Terminal“ (Terminal/PowerShell) ist ein schwarzes Fenster, in dem Sie Textbefehle eingeben und die Eingabetaste drücken, um sie auszuführen. Wählen Sie eine Methode zum Öffnen entsprechend Ihrem Computersystem:

![Vergleich der Methoden zum Öffnen von Terminals in drei Hauptsystemen](/images/docs/installation/open-terminal.png)

- **Windows**: Drücken Sie `Win + X` und dann `A` (oder klicken Sie mit der rechten Maustaste auf die Startschaltfläche und wählen Sie „Terminal“); Sie können auch `Win` drücken, um nach `powershell` zu suchen und es zu öffnen.
- **macOS**: Drücken Sie `Command (⌘) + 空格`, geben Sie `终端` oder `Terminal` ein und drücken Sie die Eingabetaste.
- **Linux**: Drücken Sie `Ctrl + Alt + T` oder suchen Sie im Anwendungsmenü nach `terminal` / `终端`.

> Hinweis für Windows-Benutzer: Das Ein-Klick-Skript unten verwendet `sh` zur Ausführung. Bitte führen Sie es im **Git Bash**- oder **WSL (Linux-Subsystem)**-Terminal aus; Wenn Sie nur die mit dem System gelieferte PowerShell verwenden, lesen Sie bitte direkt den Abschnitt „Windows: Binärdateien zur Installation herunterladen“ weiter unten.

## Schritt 2: Ein-Klick-Installation (Linux / macOS / WSL / Git Bash)

Kopieren Sie die gesamte Befehlszeile unten (die gleiche, die auf der Tool-Seite bereitgestellt wird):

```bash
curl --proto '=https' --tlsv1.2 -sSfL https://raw.githubusercontent.com/vooying-lang/vyc_preview/main/install.sh | sh
```

Fügen Sie es in das in Schritt 1 geöffnete Terminal ein und drücken Sie die Eingabetaste, um es auszuführen. Das Skript identifiziert automatisch das Betriebssystem und die CPU-Architektur und installiert den Compiler `vyc` im Verzeichnis `~/.local/bin`:

![Schematische Darstellung des Ein-Klick-Installationsbefehlsausführungsprozesses](/images/docs/installation/install-script.png)

**Tipps zum Einfügen:**

- Linux-/Git-Bash-Terminal: Klicken Sie mit der rechten Maustaste → „Einfügen“ oder drücken Sie `Ctrl + Shift + V` (normales `Ctrl + V` wird normalerweise nicht in das Terminal eingefügt).
- macOS-Terminal: Drücken Sie `Command (⌘) + V`.

**Späteres Update oder angegebene Version:**

Für die Installation und Aktualisierung wird derselbe Befehl verwendet. Bei erneuter Ausführung wird die neueste Vorschauversion überschrieben und aktualisiert. Wenn Sie eine bestimmte Version (z. B. `0.27`) dauerhaft installieren möchten, verwenden Sie Folgendes:

```bash
curl --proto '=https' --tlsv1.2 -sSfL https://raw.githubusercontent.com/vooying-lang/vyc_preview/main/install.sh | sh -s -- --version 0.27
```

### Windows: Laden Sie die zu installierenden Binärdateien herunter

Wenn Sie Git Bash/WSL nicht verwenden, können Sie es manuell in PowerShell installieren:

1. Öffnen Sie [Tools-Seite](/tooling) oder [GitHub-Releases](https://github.com/vooying-lang/vyc_preview/releases) und laden Sie die Datei herunter, die Windows x86_64 entspricht: `vyc-x86_64-pc-windows-msvc.exe` (vorbehaltlich der tatsächlich auf der Release-Seite veröffentlichten Datei).
2. Erstellen Sie ein neues Verzeichnis in PowerShell, verschieben Sie die Dateien dorthin und benennen Sie sie um (vorausgesetzt, die Dateien werden im Ordner „Downloads“ heruntergeladen):

```powershell
mkdir $HOME\.local\bin -Force
mv $HOME\Downloads\vyc-x86_64-pc-windows-msvc.exe $HOME\.local\bin\vyc.exe
```

3. Fügen Sie `%USERPROFILE%\.local\bin` zum PATH hinzu: Drücken Sie die Taste `Win`, um nach „Systemumgebungsvariablen bearbeiten“ zu suchen → klicken Sie auf „Umgebungsvariablen“ → wählen Sie `Path` in „Benutzervariablen“ aus und klicken Sie auf „Bearbeiten“ → „Neu“ → fügen Sie `%USERPROFILE%\.local\bin` ein → klicken Sie vollständig auf „OK“.
4. **Schließen Sie die aktuelle PowerShell, öffnen Sie erneut ein neues Fenster** und fahren Sie mit Schritt 3 der Überprüfung fort.

> Das aktuell vollständig umgesetzte Ziel ist **Linux x86-64**; Andere Systeme und Architekturen sind Planungsziele und die Verfügbarkeit hängt von den tatsächlich auf der Seite „Releases“ veröffentlichten Dateien ab.

## Schritt 3: Installation überprüfen (einschließlich Lösungen für den nicht gefundenen Befehl)

Geben Sie im Terminal den folgenden Befehl ein und drücken Sie die Eingabetaste:

```bash
vyc --version
```

![Vergleichstabelle für Installation und PATH-Konfiguration überprüfen](/images/docs/installation/path-setup.png)

- **Zeigen Sie direkt die `vyc 0.1.0 ...`-Versionsnummer an**: Die Installation ist erfolgreich, fahren Sie mit Schritt 4 fort.
- **Prompt `command not found` oder „vyc nicht gefunden“**: Dies bedeutet, dass `~/.local/bin` nicht zu `PATH` hinzugefügt wurde. Führen Sie die folgenden drei Zeilen der Reihe nach aus (macOS-Standard zsh, bitte ersetzen Sie `.bashrc` durch `.zshrc`):

```bash
echo 'export PATH="$HOME/.local/bin:$PATH"' >> ~/.bashrc
source ~/.bashrc
vyc --version
```

**Zusätzliche Tipps für macOS-Benutzer:** Wenn bei der ersten Ausführung ein Popup-Fenster mit der Meldung „Entwickler konnte nicht überprüft werden“ angezeigt wird, öffnen Sie „Systemeinstellungen → Datenschutz und Sicherheit“, suchen Sie die entsprechende Eingabeaufforderung und klicken Sie auf „Trotzdem öffnen“, kehren Sie dann zum Terminal zurück und versuchen Sie es erneut.

## Schritt 4: Führen Sie das erste Programm aus

Erstellen Sie zunächst eine neue Datei namens `hello.vy` mit folgendem Inhalt:

```vy
fn main() {
    println("Hello, vylang!");
}
```

- **Möchten Sie den Editor nicht öffnen? ** Sie können die folgende Zeile direkt im Linux-/MacOS-Terminal (einschließlich WSL, Git Bash) ausführen, um automatisch Dateien zu erstellen:

```bash
printf 'fn main() {\n    println("Hello, vylang!");\n}\n' > hello.vy
```

- Wenn Sie es manuell mit Notepad oder VS Code gespeichert haben, geben Sie bitte zuerst `cd` im Terminal ein, um das Verzeichnis einzugeben, in dem sich die Datei befindet (z. B. Desktop: `cd ~/Desktop`, chinesisches System könnte `cd ~/桌面` sein).

Führen Sie dann Folgendes aus:

```bash
vyc run hello.vy
```

Wenn `Hello, vylang!` auf dem Bildschirm erscheint, bedeutet dies, dass die Installation und der Betrieb erfolgreich waren!

![Bild der Ausführung des ersten Vooying-Programms](/images/docs/installation/hello-run.png)

Nächster Schritt: [Erlernen Sie die Grundlagen von Vooying Language](/docs/beginner/language) oder lernen Sie [vyc und die Verwendung der VY-Toolkette](/docs/beginner/tooling).
