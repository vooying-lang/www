---
subtitle: Befehlszeilenhandbuch · Caching und Reproduzierbarkeit
---

# Caching und Reproduzierbarkeit

Inhaltsschlüssel kodieren Aktionstypen, Paketidentitäten, Buildziele, Compiler-Fakten, Optionen und Quell-/Asset-Snapshots in eindeutige Bezeichner. Der Quellcode und die statischen Assets bilden beim ersten Lesen einen festen Snapshot, um Inkonsistenzen zwischen dem Syntaxbaum und dem Fingerabdruck zu vermeiden, die durch Festplattenänderungen während des Builds verursacht werden.

Cache-Objekte verfügen über Formatversionen und Integritätsprüfungen; Illegale oder beschädigte Objekte können nicht als gültige Produkte verwendet werden und das Rollback-Verhalten wird entsprechend bestimmten Cache-Stufen durchgeführt.

Nächster Schritt: [Testen und Verifizieren lernen](/docs/beginner/testing).
