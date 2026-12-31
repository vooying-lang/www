# vylang language feature panorama

vylang is a **safe, system-level, zero-third-party dependency, and bootstrappable** programming language: safety is the default, performance targets zero overhead, and correctness can carry evidence and be reviewed.

> The property page presents a panoramic view of the design solution; the code example is a schematic representation of the design form, and the specific syntax details are subject to the official syntax document.

## Five core propositions

- **Secure by Default**: Type checking, borrow checking, ownership and memory management jointly carry security boundaries.
- **Extreme performance**: Running performance, product volume and resource usage are anchored by the optimal implementation of the same semantics.
- **Full stack self-developed and self-sufficient**: The compiler is self-developed with all pipelines, zero third-party dependencies, and the product does not rely on external backends or runtimes.
- **Provable and verifiable**: From refined types to evidence certificates, the correctness is portable and reviewable.
- **Elegant syntax**: `fn`, `let mut`, `struct`, `enum`, `match`, `impl` form a consistent mental model with ownership semantics.

## 21 subject areas

1. basic language
2. Error handling and multiple value returns
3. Memory management: three-stage GC and deterministic destruction
4. Type systems: generics, traits, and dyn
5. Refined Types and Proof Systems
6. Contract system: four-axis agreement of behavior, usage, performance, and error
7. effector system
8. Verification and evidence system
9. Concurrency, Executors and Parallelism
10. SIMD vectors and GPU computing
11. Subject Area: Scientific Computing Embedded
12. Metaprogramming: macros, comptime, and derive
13. Parameter packs and generic multivalues
14. High precision and extended numerical values
15. Engineering and Project Organization
16. Standard library, ecology and static embedding
17. Embedded and underlying capabilities
18. cross-language interface
19. Capability Registration and Security Architecture
20. Bootstrapping and execution consistency
21. Diagnosis and AI collaboration
