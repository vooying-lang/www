---
subtitle: Embedded Handbook · GPU and Embedded
---

# GPU and Embedded

`#[gpu]` marks kernel. CPU simulator, `spirv-val` structure verification and real GPU device execution are three different states and cannot replace each other.

The bare/no_std capability gate only proves the corresponding language subset and static budget, and does not mean that all bare metal boot, linking and real device paths have been completed. The target capability matrix should be checked before use.

Return to the [Intermediate Language Guide](/docs/intermediate/language), or go to the [Examples Library](/examples) to continue practicing.
