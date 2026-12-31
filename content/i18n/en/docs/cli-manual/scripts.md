---
subtitle: Command Line Manual · Script Execution and Parameters
---

# Script execution and parameters

```bash
vyc run task.vy input.txt --verbose
```

The parameters after the script path are read through `args()`, and the script name does not enter the parameter list. Compiler parameters should be placed before the source code path.

```vy
fn main() {
    println(args());
}
```

Currently, shebang line skipping has been implemented; naked file implicit running, stdin, `vyc run --native` and in-process `eval` are still registered as plans according to `scripting.md` and cannot be written as current usage.
