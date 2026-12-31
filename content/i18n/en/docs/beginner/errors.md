---
subtitle: Common error codes and troubleshooting methods
intro: Understand the meaning of common compilation errors and find correction directions from the error code, source code location and description.
points:
  - Reading error codes and diagnostic locations
  - Troubleshooting type, parameter and borrowing issues
  - Identify current execution capability boundaries
---

# Compile error index table

Compilation errors are used to point out locations and rules in the source code that need to be corrected. When encountering an error, first read the error code, source code location and following instructions, and then start troubleshooting from the first error.

## Run static checks

After modifying the program run:

```bash
vyc check hello.vy
```

Static checking will find problems with names, types, parameters, ownership and capability boundaries before running the program. When multiple errors occur in succession, subsequent errors may be caused by the first error.

## Common error codes

| error code | possible reasons | Investigation direction |
|---|---|---|
| `E0322` | Used the deprecated unified numeric type name | Use fixed width types such as `i64`, `u64`, `f64` instead |
| `E0316` | The called method is not supported by the array or slice | Check receiver type, method name and available interfaces |
| `E0318` | The type does not have a corresponding associated function, or the calling parameters do not meet the requirements. | Check type paths, function names, and arguments |
| `E0202` | The call depth exceeds the safe upper limit | Check for recursive exits, loop calls, and deep task calls |
| `E0344` | The current implementation does not support passing enumeration elements directly through the channel | Pass scalar results instead, or use indirect data expressions |

The error code helps locate the problem category. The specific instructions and source code location given by the compiler are the main basis for correcting the code.

## type mismatch

Fixed width values ​​do not automatically convert between each other in all scenes. Check whether the variable annotation, parameter type and return value are consistent, and perform explicit conversion when the width needs to be changed.

Generic functions also need to satisfy Trait constraints. If a type cannot be passed into a generic interface, check whether it has the implementation required by the interface.

## Parameters and function calls

Common problems with function calls include missing required parameters, wrong ordering of parameters, misspelling of named arguments, and incomplete associated function paths.

First check the parameter list against the function definition, and then confirm whether the call is a free function, method or associated function. When calling with a function value, the available argument forms may differ from those in a direct call.

## Ownership and Borrowing

The original binding cannot continue to be used after the value is moved; read-only borrowing and variable borrowing cannot conflict. When encountering related errors, you can:

- Shorten the scope of borrowing.
- Adjust where the movement occurs.
- Explicitly clone when independent values ​​are needed.
- Reorganize the order of data access.

`mut` only allows binding modifications and does not bypass move or borrow rules.

## Current capacity limitations

Some syntax or data forms are only available in certain execution modes. Coverage may vary for `vyc check`, `vyc run`, and `vyc exe`.

When encountering a clear capability rejection, you should adjust the data expression or execution method according to the error description, and do not ignore the error and continue running.

Return to [Beginner's Language Guide](/docs/beginner/language), or continue to [Learning Testing and Validation](/docs/beginner/testing).
