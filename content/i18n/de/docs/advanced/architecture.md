---
subtitle: Aktuelle Pipeline- und Zielkompilierungsarchitektur
intro: Unterscheiden Sie zwischen aktueller Dual-Backend-Implementierung, Zielkompilierungsarchitektur und Bootstrap-Verifizierungskaliber.
points:
  - Aktueller nativer Hauptpfad
  - Zielkompilierungsarchitektur
  - Differentialverifikation und Determinismus
---

# Compiler-Architektur

Der Compiler von vylang verwaltet sowohl die aktuelle Implementierung als auch die Zielarchitektur: Aktuelle Fähigkeiten werden durch Quellcode, Tests und Fähigkeitsmatrizen nachgewiesen, und das Zieldesign wird als Leitfaden für die nachfolgende Entwicklung verwendet. Die beiden können sich nicht gegenseitig ersetzen.

## Aktueller nativer Hauptpfad

Der aktuelle native Kompilierungsprozess kann wie folgt zusammengefasst werden:

```text
source.vy
  → 词法与语法分析
  → 类型与借用检查
  → 优化与资源安全处理
  → 文本汇编后端 / 自产 ELF
```

Als nächstes [lesen Sie den Entwurf des konfigurierbaren Schreibstils](/docs/advanced/syntax-style).
