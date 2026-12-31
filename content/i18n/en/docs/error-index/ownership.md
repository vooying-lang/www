---
subtitle: Compilation error index table · Ownership and borrowing
---

# Ownership and Borrowing

The original binding cannot continue to be used after the value is moved; read-only borrowing and variable borrowing cannot conflict. When encountering related errors, you can:

- Shorten the scope of borrowing.
- Adjust where the movement occurs.
- Explicitly clone when independent values ​​are needed.
- Reorganize the order of data access.

`mut` only allows binding modifications and does not bypass move or borrow rules.
