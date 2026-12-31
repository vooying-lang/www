---
subtitle: Compile error index table · Run static checks
---

# Run static checks

Compilation errors are used to point out locations and rules in the source code that need to be corrected. When encountering an error, first read the error code, source code location and following instructions, and then start troubleshooting from the first error.


After modifying the program run:

```bash
vyc check hello.vy
```

Static checking will find problems with names, types, parameters, ownership and capability boundaries before running the program. When multiple errors occur in succession, subsequent errors may be caused by the first error.
