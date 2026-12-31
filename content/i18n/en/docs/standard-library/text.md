---
subtitle: Standard Library · Text and Strings
---

# Text and strings

`str` represents an immutable text view, and `String` is used in scenarios where text needs to be built or modified step by step. `String::new()` creates an empty string, `push_str` appends text, and `len()` returns the number of bytes.

When processing user input, file content, or network data, you should be aware that text length is measured in bytes and is not equivalent to the number of characters.
