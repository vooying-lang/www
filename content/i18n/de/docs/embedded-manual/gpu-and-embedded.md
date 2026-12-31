---
subtitle: Embedded-Handbuch · GPU und Embedded
---

# GPU und eingebettet

`#[gpu]` markiert den Kernel. CPU-Simulator, `spirv-val`-Strukturüberprüfung und echte GPU-Geräteausführung sind drei verschiedene Zustände und können sich nicht gegenseitig ersetzen.

Das bare/no_std-Fähigkeits-Gate beweist nur die entsprechende Sprachteilmenge und das statische Budget und bedeutet nicht, dass alle Bare-Metal-Boot-, Verknüpfungs- und realen Gerätepfade abgeschlossen wurden. Die Zielfähigkeitsmatrix sollte vor dem Einsatz überprüft werden.

Kehren Sie zum [Sprachführer für Fortgeschrittene] (/docs/intermediate/Language) zurück oder gehen Sie zur [Beispielbibliothek] (/examples), um mit dem Üben fortzufahren.
