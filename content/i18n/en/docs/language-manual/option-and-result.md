---
subtitle: Language Manual · Null Values ​​and Failure
---

# Null values ​​and failure

vylang has no nullable reference. Use `Option<T>` when the value may not exist, use `Result` when the operation may fail. For example, after reading the first item of a list, two cases can be handled explicitly:

```vy
match values.first() {
    Some(value) => println(value),
    None => println("empty"),
}
```

Next chapter, [Learning Functions and Closures](/docs/beginner/functions).
