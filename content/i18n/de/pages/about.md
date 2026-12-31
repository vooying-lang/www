---
subtitle: Projektpositionierung, Gestaltungsprinzipien und Markenbeschreibung.
---

# Über Vooying Language

Vooying Language (englisch **vooying-lang**, bezeichnet als **vylang**) ist eine unabhängig entwickelte Systemprogrammiersprache. Sprachimplementierungen, Compiler, Laufzeiten und Toolchains entwickeln sich mit dem gleichen Ziel: Sicherheit, Leistung und Ausdruckskraft nicht mehr als Kompromiss zu betrachten.

## Marke und Name

- Chinesischer Name: **Vooying Language**
- Englischer Name: **vooying-lang**
- Allgemeine Abkürzung: **vylang**
- Compiler-Befehl: `vyc`
- Projekterstellungsbefehl: `vy`
- Quelldateierweiterung: `.vy`

## Gestaltungsprinzipien

### „Sicher“ ist die Standardeinstellung

Eigentum, Ausleihprüfung, Nicht-Null-Referenzen und explizite Fehlerausdrücke bilden die Grundlage der Sprache. Sicherheitsfunktionen sind keine optionalen Plug-Ins und auch keine nachträglichen Zusatzanalysetools.

### Kommen Sie direkt bei uns an

Von der lexikalischen Analyse und Typprüfung bis hin zu Maschinencode und ELF wird die Kompilierungspipeline autonom gesteuert. Sprachdesign und Codegenerierung können gemeinsam um dieselben semantischen Ziele herum entwickelt werden.

### Klare Projektgrenzen

Schichtweise Pflege von Sprachspezifikationen, Compilern, Bibliotheksfamilien, Laufzeiten und Toolketten. Aktuelle Fähigkeiten und zukünftige Routen werden separat gekennzeichnet, ohne dass Marketingsprache verwendet wird, um Implementierungsgrenzen zu verdecken.

## Aktueller Stand

Das aktuelle vollständige Implementierungsziel des Projekts ist **Linux x86-64**. Der Compiler ist derzeit in Rust implementiert und das langfristige Ziel besteht darin, von vylang gebootet zu werden.

## Inhaltspflege

Die Dokumente dieser Website sind in Markdown geschrieben und die Inhaltspflege wird durch Ändern der Quelldateien `content/docs` und `content/pages` im Projekt abgeschlossen.
