---
subtitle: Befehlszeilenhandbuch · Kurzer Überblick über aktuelle Befehle
---

# Schnelle Überprüfung des aktuellen Befehls

`vyc` ist der Einstieg zu Compilern und Single-File-Tools, während `vy` auf Projektkonstruktion und Paketverwaltung ausgerichtet ist. Die beiden entwickeln sich im selben Lager und in derselben Version. `vy` verwendet die Konstruktion und Cache-Implementierung über die Compiler-Bibliotheksschnittstelle wieder, anstatt den `vyc`-Unterprozess zu starten oder die Kompilierungspipeline zu duplizieren.

> Inhalt basierend auf: `docs/build.md`, `docs/scripting.md`, `docs/grammar/toolchain/` und `docs/size.md`. In diesem Kapitel wird nur die aktuelle Implementierung als verfügbare Befehle aufgeführt und die Planungsfunktionen werden separat erläutert.


| Befehl | verwenden | Aktueller Stand |
|---|---|---|
| `vyc run file.vy` | Ausführung des Tree-Traversal-Interpreters | Realisiert |
| `vyc check file.vy` | Statische Semantikprüfung | Realisiert |
| `vyc exe file.vy` | Generieren Sie natives ELF | Realisiert |
| `vyc build` | Einzelne Datei und kompatibler Build-Eintrag | Realisiert |
| `vy build` | Arbeitsbereich und Projektbau | Implementiert, Registry-Pull wurde noch nicht implementiert |
| `vy test` | Datei- oder Arbeitsbereichstest | Entsprechende vertikale Schnitte wurden realisiert |
