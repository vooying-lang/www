---
subtitle: Embedded Handbook · Raw Pointers and Unsafe Bounds
---

# Raw pointers and unsafe boundaries

Raw pointer dereferences, partial extern operations, `unchecked`, off bounds checking, and overflow wraparound are among the underlying bounds that need to be explicitly selected.

Secure code cannot rely on these escape hatches to hide ownership, aliasing, or lifecycle issues. Unimplemented forms should be rejected loudly, rather than automatically reverting to undefined behavior.
