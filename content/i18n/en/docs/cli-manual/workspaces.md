---
subtitle: Command Line Manual · Workspace and Dependencies
---

# Workspace and dependencies

`vy.toml`, source code and optional `vy.lock` make up the project. Workspace members are mapped to deterministic action DAGs, and dependencies are executed before consumers; the same dependency wave can be run in parallel, and the results are still aggregated in a deterministic order.

The package identities, interfaces and source code snapshots that path depends on will be entered into the build fingerprint. Registry pulls, `build.vy`, and semantic-level increments are currently still incomplete.
