---
subtitle: Eingebettetes Handbuch · Inline-Montage
---

# Inline-Montage

Inline-Assembly verwendet nur den nativen Kompilierungspfad und der Interpreter lehnt ihn explizit ab. Für `#[asm_syntax(intel)]` und `#[asm_syntax(att)]` müssen ausgewählte Dialekte, Zielregister, Einschränkungen und Speicheroperationen den entsprechenden ABI- und Sicherheitsgrenzen entsprechen.

Inline-Assembly-Fähigkeit bedeutet nicht, dass alle Anweisungen, alle Ziele und alle Ausführungsdomänen unterstützt werden. Das spezifische Formular unterliegt `docs/inline-asm.md` und Tests.
