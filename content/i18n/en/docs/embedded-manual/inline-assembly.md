---
subtitle: Embedded Manual · Inline Assembly
---

# inline assembly

Inline assembly only takes the native compilation path, and the interpreter will explicitly reject it. For `#[asm_syntax(intel)]` and `#[asm_syntax(att)]` selected dialects, target registers, constraints, and memory operations must adhere to the corresponding ABI and security boundaries.

Inline assembly capability does not mean that all instructions, all targets and all execution domains are supported. The specific form is subject to `docs/inline-asm.md` and testing.
