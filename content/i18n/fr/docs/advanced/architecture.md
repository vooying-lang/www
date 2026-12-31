---
subtitle: Architecture actuelle du pipeline et de la compilation cible
intro: Faites la distinction entre l'implémentation actuelle à double backend, l'architecture de compilation cible et le calibre de vérification d'amorçage.
points:
  - Chemin principal natif actuel
  - Architecture de compilation cible
  - Vérification différentielle et déterminisme
---

# Architecture du compilateur

Le compilateur de vylang conserve à la fois l'implémentation actuelle et l'architecture cible : les capacités actuelles sont prouvées par le code source, les tests et les matrices de capacités, et la conception cible est utilisée pour guider l'évolution ultérieure. Les deux ne peuvent pas se remplacer.

## Chemin principal natif actuel

Le processus de compilation native actuel peut être résumé comme suit :

```text
source.vy
  → 词法与语法分析
  → 类型与借用检查
  → 优化与资源安全处理
  → 文本汇编后端 / 自产 ELF
```

Ensuite, [lisez le brouillon du style d'écriture configurable] (/docs/advanced/syntax-style).
