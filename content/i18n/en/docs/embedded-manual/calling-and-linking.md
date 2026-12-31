---
subtitle: Embedded Manual · Calling Conventions and Links
---

# Calling conventions and links

The current ABI is based on the x86-64 calling convention. Integer and floating point parameters use corresponding registers respectively, and aggregates that exceed the register quota or do not meet the register classification are stacked.

Self-produced ELF can generate dynamic link information for import, and export `crabi fn` to enter the dynamic symbol table. There are still clear boundaries for callback trampolines, partial imported function references, variadic floating point, and more forms of linking.
