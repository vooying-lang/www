---
subtitle: Experimental design draft · Not yet implemented
intro: Study the source code writing form selected by the project configuration, while maintaining standard syntax, unique semantics and zero additional runtime overhead.
points:
  - Keywords, type names and operator aliases
  - Declarations, Loops, and Layout Candidate Forms
  - Macros, cross-packages and diagnostic boundaries
label: EXPERIMENTAL DRAFT
---

# Configurable writing style

> **Experimental design draft · Not yet implemented. ** This article organizes candidate capabilities and design boundaries without changing the current vy syntax or compilation behavior. The configuration keys, configuration fragments and alternative writing methods in this article are design examples and will not be accepted by `vyc` currently.

## Feature overview

The research on configurable writing styles is to allow projects to choose a source code writing form that is more suitable for the team or community without changing the program semantics. It only changes the source code expression and does not give vy access to other languages' types, evaluation, or runtime rules.

The draft contains six categories of candidate capabilities:

- Additional spellings for keywords, built-in type names, and existing operators.
- Alternative symbols for specific positions such as parameters, return values, and function bodies.
- Prefixed return type function and three-stage expression `for`.
- Optional semicolon and indent blocks.
- Constraints paired with macros, cross-package builds, diagnostics, and formatting tools.
- Clear diagnosis of conflicts, ambiguities, and unsupported combinations.

### core principles

1. **No changes at all by default**: When configuration is not enabled, existing keywords, semicolons, braces, macros, diagnostics, and generated code remain intact.
2. **Standard writing methods are always available**: The default direction only adds writing methods, and existing source code, macros and code generation tools always have a common grammatical basis.
3. **Semantics remain unique**: ownership, borrow checking, types, overflows, calling conventions, control flow, and evaluation order do not change with writing style.
4. **Isolation between projects**: Configuration only affects the current package, dependencies and callers are not mandatory, and public interfaces use standard names by default.
5. **Ambiguities must not be resolved silently**: Duplications, conflicts, multiple legal parses, and unsupported combinations should all result in loud errors.
6. **Zero Runtime Overhead**: Writing differences are eliminated at compile time, and no runtime table lookups, syntactic dispatch, or auxiliary objects are introduced.

## Configure model

### Project level configuration

The draft only considers configuration in the package root `vy.toml`. The configuration is submitted with the source code, and all targets in the package share the same set of rules; the dependent package does not inherit the caller's configuration, and the caller will not be forced to change the writing method by the dependent package.

The first version does not open file-level coverage, nor does it read private vocabularies in user directories. This avoids unclear priorities caused by merging multiple layers of configurations and ensures consistent results for the same project on different machines.

The following is a complete conceptual example, **only used to illustrate the design structure**:

```toml
[syntax]
profile-version = 1
compatibility = "extend"

[syntax.aliases]
fn = ["func", "函数"]
i64 = ["long", "int64"]
"==" = "等于"

[syntax.roles]
parameter_type_separator = [":", "<-"]
fn_decl_return_separator = ["->", ":"]
function_body_open = ["{", "["]
function_body_close = ["}", "]"]

[syntax.forms]
function = ["standard", "prefix-return"]
for = ["standard", "three-clause"]

[syntax.layout]
optional_semicolons = true
significant_indentation = true
block_introducer = ":"
```

Unknown configuration keys, error types, unknown symbol positions, and unsupported combinations must be reported as errors and cannot be silently ignored like normal metadata. The configuration structure version and language version are managed separately to avoid mistaking configuration format upgrades for language capability upgrades.

### Extension first

The default direction is extension: standard `fn`, `i64`, `->`, `{}` and other writing methods will continue to be valid, and only additional forms will be added to the configuration. This way, the standard library, macro artifacts, and code generation tools can always generate standard vy syntax.

Lossy substitutions that may invalidate standard writing are not part of the default direction and are only reserved as independent follow-up review matters. See scope boundaries at the end of the article for details.

## Keywords, type names and operator aliases

### keyword alias

Concept configuration:

```toml
[syntax.aliases]
fn = "函数"
let = "令"
if = "如果"
else = "否则"
return = "返回"
```

Corresponding candidate writing methods:

```vy
函数 相加(a: i64, b: i64) -> i64 {
    如果 a > b {
        返回 a;
    } 否则 {
        返回 b;
    }
}
```

In extended mode, standards `fn`, `let`, `if`, etc. are still valid. The alias only takes effect in the corresponding source code location and does not affect strings, comments and document text.

The draft does not allow alias chains, circular definitions, multiple targets with the same name, and unregistered conflicts. Reserved words that have not yet acquired semantics cannot acquire capabilities in advance through aliases.

### Built-in type name aliases

Concept configuration:

```toml
[syntax.aliases]
i64 = "long"
i8 = "int8"
```

Candidate writing methods:

```vy
fn add(a: long, b: long) -> long {
    a + b
}
```

Among them, `long` is always equivalent to the fixed-width `i64`, and does not inherit the platform-dependent `long` width in C language, nor introduce implicit conversion or different overflow behavior.

Type name aliases only take effect in type positions. When a variable, field or function is named `long`, it should not be rewritten as `i64`. If a module declaration, import, or macro expansion produces a real type with the same name, a conflict must be reported, and hidden precedence cannot be established.

Aliases are not new type declarations, are not exported or imported, and do not enter public interfaces, symbol names, or calling conventions. Interfaces and diagnostics seen by other packages still use `i64`.

### Existing operator aliases

Concept configuration:

```toml
[syntax.aliases]
"+" = "加"
"==" = "等于"
```

Candidate writing methods:

```vy
a 加 b
a 等于 b
```

They still represent `a + b` and `a == b` respectively, and precedence, associativity, short-circuiting rules, and evaluation semantics remain unchanged.

This is not equivalent to a named intermediate function call. Function name resolution, overloading, parameter transfer and return types are not simple aliases. The first version does not allow such capabilities, nor does it allow users to customize the priority of numerical operators.

## Context symbols and delimiters

### explained by grammatical position

Replacement symbols need to be limited to specific locations, and global text replacement cannot be performed on the entire source code. For example, the draft discusses parameter type delimiters, function declaration return delimiters, and function body delimiters respectively:

```toml
[syntax.roles]
parameter_type_separator = [":", "<-"]
fn_decl_return_separator = ["->", ":"]
function_body_open = ["{", "["]
function_body_close = ["}", "]"]
```

Corresponding candidate form:

```vy
func add(i<-int8): i8 [
    i
]
```

Its target meaning is equivalent to:

```vy
fn add(i: i8) -> i8 {
    i
}
```

Here `<-` only plays the role of separation in the parameter type position, the signed `:` only plays the role of separation in the function return, and `[]` only plays the role of delimitation in the function body position. Arrays, indexes, structure fields, function types, and closures should not be accidentally changed by unrelated configuration.

Return symbols in function declarations, function types, closures, and external interface signatures need to be registered separately. Just because one location accepts an alternative symbol does not mean that other locations automatically accept it.

### Conflicts and Lexical Boundaries

Custom symbols are processed according to the determined longest match, and `::` cannot be split into two `:`. Strings, characters, comments, and document text are not included in the replacement.

If there are multiple legal interpretations of the same input at a certain location, the location and alternative meanings must be indicated. The semantics cannot be determined silently by "array first", "block first", "last configuration takes effect" or the order of parsing attempts.

## Alternative function declaration form

The draft studies the functional form of prepended return types. Concept configuration:

```toml
[syntax.aliases]
i64 = "long"

[syntax.forms]
function = ["standard", "prefix-return"]
```

Candidate writing methods:

```vy
long add(a: long, b: long) {
    a + b
}
```

Equivalent standard form:

```vy
fn add(a: i64, b: i64) -> i64 {
    a + b
}
```

The first `long` represents the return type, not a function name or an ordinary identifier. Both forms must jointly express names, generics, parameters, return types, constraints, and function bodies, and be subject to the same type checking.

The first scope of the study only considers free functions, explicit return types, ordinary parameters, and braced function bodies. Asynchronous functions, external interfaces, trait/impl methods, complex generics, and indented function bodies need to be evaluated individually and are not automatically included. Functions without a return value can still use the standard `fn` form without introducing the `void` rules of other languages.

## three-part form for

Concept configuration:

```toml
[syntax.forms]
for = ["standard", "three-clause"]
```

Candidate writing methods:

```vy
for (i = 0; i < 10; i++) {
    println(i);
}
```

### Suggestion semantics

1. `i = 0` creates a new variable binding within the loop scope, and the initialization is only performed once.
2. Loop variables are only visible within the loop; outer bindings with the same name are obscured during the loop.
3. The condition is judged first in each iteration, and the condition result must be `bool`.
4. After the loop body ends normally, the step is executed, and then the next condition judgment is entered.
5. This layer `continue` first ends the current loop body and executes the step, and then determines the next condition.
6. This layer `break` exits directly without stepping.
7. Modifying `i` in the loop body will affect subsequent conditions and steps.
8. Step overflow follows vy's checking rules and does not inherit C's undefined behavior.

`return`, nested loops, and resource cleanup must also maintain an explicit order. The local values ​​of each round of loop body are cleared before stepping, and the loop scope is cleared when exiting; any path cannot be leaked or cleaned repeatedly.

You cannot simply rewrite the three-stage `for` into an ordinary `while` with the step at the end of the loop body, because `continue` will skip the step. It cannot always be rewritten as range iteration, because the loop body may modify the control variable.

`i++` is only a candidate abbreviation for `i += 1` at loop step positions, and the expression result is discarded. It does not therefore become a global postfix operator, and the two semicolons in parentheses always remain clause separators.

The first edition does not consider omitted clauses, multiple initializations, multiple steps, or complex declarations.

## Optional semicolon

The goal of optional semicolons is to accept meaningful newlines, not to automatically supplement arbitrary semicolons.

Candidate form:

```vy
fn add(a: i64, b: i64) -> i64 {
    let x = a
    let y = b
    x + y
}
```

The draft rules include:

- Within `()` in expression and parameter lists, newlines are continued by default.
- Within `[]` at positions such as arrays and indexes, line breaks are continued by default.
- Within the statement block `{}`, a newline after the complete statement can terminate the statement.
- Incomplete forms such as operators, commas, and periods must be continued on a new line.
- A newline terminates a statement only if the grammar allows the end of a complete statement.
- Semicolons can always be written explicitly, for use with multiple statements on a line or for active disambiguation.
- Line break directly after `return` means no expression is returned; parentheses or other explicit line continuation forms are required to return the next line of expression.
- Ask for semicolons or parentheses when unsure, and give a diagnosis.

Struct fields, macro content, and other locations with special layout rules do not directly apply ordinary statement block rules. The semicolon in the clause of the three-paragraph `for` cannot be omitted.

## indent block

The draft study expresses statement blocks with colons, newlines, and indentation, while retaining the curly brace form:

```vy
fn log(message: str):
    println(message)
```

Return types and block descriptors can be distinguished by position:

```vy
fn add(a: i64, b: i64) : i64:
    a + b
```

The first colon is followed by the type and plays the role of return separation; the second colon is followed by line breaks and indentation and plays the role of block guidance. The colon after the signature in `fn log(message: str):` wraps directly, thus indicating the start of the block and not a missing return type.

### Indentation safety rules

- The rollback must reach an existing ancestor level.
- Mixing of tabs with spaces, invisible control characters, and bidirectional control characters must be diagnosed.
- Blank lines and pure comment lines do not change the indentation level.
- `else` must match the level corresponding to `if`.
- Grammatical locations for which layout is not yet supported must be explicitly rejected.
- Empty indented blocks are illegal; empty functions continue to use standard curly brace form, such as `fn noop() {}`.

The draft does not introduce `pass`. Whether you are allowed to mix braces and indentation in the same file can be governed by the formatting tool's style policy, but standard braces are always parsable.

## Macro, cross-package and tool compatibility

Different writing styles can be chosen for different packages. The configuration of the macro definer and caller must maintain separate boundaries and cannot rely on a global variable alias table.

In extended mode, macros and tools can always generate standard vy syntax. All entries that convert text back into syntax need to be explicitly configured and cannot read the implicit global machine state.

If a certain alternative form cannot be captured, expanded, re-parsed or diagnosed correctly by a macro, an error must be reported explicitly when configuring or calling it. It cannot first let the ordinary source code pass and then silently parse the error in the macro.

Public package documentation, cross-package interfaces, and diagnostics use fully qualified names by default. Formatting and migration tools need to preserve original spelling, source code location, and layout information, and support explicit conversion between project styles and standard forms.

## Diagnostics, caching and security

### Diagnostic principles

- The configuration error points to the specific key and value of `vy.toml`.
- Parsing errors indicate both the standard notation and the notation accepted by the current configuration.
- Errors in substitution functions, loops, and layouts point to the snippets that the user actually wrote.
- True ambiguity lists candidate meanings and does not silently select priorities.
- Avoid cascading errors, crashes or infinite loops when the form cannot be determined.

### Reproducible build

The configuration content and its format version need to be included in the relevant cache identity. Merely adjusting key order, whitespace, or comments should not change configuration identity; real semantic configuration changes must invalidate the associated cache.

After the configuration parsing fails, you cannot continue to use the old configuration product. Public interfaces, symbols, and calling conventions use standard identities and do not change when a package adopts an alias.

### Unicode and resource constraints

Aliases require explicit Unicode normalization rules and reject bidirectional control characters, zero-width invisible characters, and other misleading control characters. Configuration must not contain executable code, implicit environment queries, or network access.

The default path should maintain existing processing costs. After the configuration is enabled, the draft requires deterministic matching, limited look-ahead, and clear resource caps, and does not use source code duplication, regular replacement, unbounded backtracking, or repeated full source code scanning.

## range boundary

The first version design does not promise the following capabilities:

- File level configuration override.
- `[]` replacement for any block of statements.
- Any grammar, any rearrangement of declaration parts, or any operator precedence.
- The prepended return form of all asynchronous, external interface, trait/impl methods.
- Optional clauses and multiple expressions for the three-paragraph `for`.
- Global `++`/`--`.
- Named intermediate function call.
- Full portfolio support for any alternative form and all combinations of layouts, macros and tools.

Combinations not explicitly listed should be treated as unsupported rather than left to the compiler's guesswork.

### Independent review of lossy replacements

Lossy replacement may render standard writing invalid in the current package. For example, exchanging the meanings of `:` and `<-` will affect the existing source code and macro products, so it does not belong to the default expansion direction.

If re-evaluated in the future, the mapping must act on the original symbol simultaneously and cannot produce cascading results through multiple rounds of text replacement; it must also provide a clear standard syntax generation channel and ensure that the configuration is not propagated to dependencies or callers. Only after the expansion model has stabilized will it be necessary to discuss whether to continue in this direction.

## Follow-up research sequence

The draft proposes to proceed in stages, with each step requiring separate review:

1. **Configuration verification and default path**: Freeze the configuration structure, roles and compatibility rules to ensure that they are completely unchanged when not enabled.
2. **Basic Aliases**: Study keywords, built-in type names, and existing operator aliases.
3. **Contextual Symbols and Functional Forms**: Handles position-specific symbols and prepended return type functions.
4. **Three-stage loop**: Verify scope, stepping, nested control and resource cleanup, then consider stepping abbreviation.
5. **Macro and cross-package compatibility**: Clarify macro and tool boundaries between different configurations.
6. **Layout Capabilities**: Explore optional semicolons first, then indent blocks and accompanying diagnostics and formatting.
7. **Lossy Replacement Review**: Re-evaluate necessity only after the scaling pattern has stabilized.

Each capability is suitable for implementation review only if it has semantic equivalence, clear diagnosis, tool compatibility, cache reproducibility, and consistent compilation path results.
