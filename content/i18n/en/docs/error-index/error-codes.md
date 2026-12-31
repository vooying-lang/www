---
subtitle: Compilation error index table · Common error codes
---

# Common error codes

| error code | possible reasons | Investigation direction |
|---|---|---|
| `E0322` | Used the deprecated unified numeric type name | Use fixed width types such as `i64`, `u64`, `f64` instead |
| `E0316` | The called method is not supported by the array or slice | Check receiver type, method name and available interfaces |
| `E0318` | The type does not have a corresponding associated function, or the calling parameters do not meet the requirements. | Check type paths, function names, and arguments |
| `E0202` | The call depth exceeds the safe upper limit | Check for recursive exits, loop calls, and deep task calls |
| `E0344` | The current implementation does not support passing enumeration elements directly through the channel | Pass scalar results instead, or use indirect data expressions |

The error code helps locate the problem category. The specific instructions and source code location given by the compiler are the main basis for correcting the code.
