---
subtitle: Command Line Manual · Caching and Reproducibility
---

# Caching and reproducibility

Content keys encode action types, package identities, build targets, compiler facts, options, and source/asset snapshots into unique identifiers. The source code and static assets form a fixed snapshot when read for the first time to avoid inconsistency between the syntax tree and the fingerprint caused by disk changes during the build.

Cache objects have format versions and integrity checks; illegal or damaged objects cannot be used as valid products, and rollback behavior is performed according to specific cache stages.

Next step, [Learn Testing and Verification](/docs/beginner/testing).
