---
subtitle: Standard library · Choosing the right capabilities
---

# Choose the right capabilities

- When only saving simple sequences, use arrays or `Vec<T>` first.
- When key search is required, use `HashMap<K, V>`.
- When you need to remove duplicates, use `HashSet<T>`.
- When text needs to be constructed, use `String`.
- Use `Option<T>` and `Result` when you need to handle absences and failures explicitly.

Return to the Documentation Center (/docs), or continue reading the Intermediate Language Guide (/docs/intermediate/language).
