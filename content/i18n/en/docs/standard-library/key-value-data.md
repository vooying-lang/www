---
subtitle: Standard library · Key-value data
---

# key value data

`HashMap<K, V>` is used for key-value mapping, and `HashSet<T>` is used for deduplication collections. Generic parameters specify the types of keys and values:

```vy
let mut scores = HashMap::<str, i64>::new();
scores.put("compiler", 100);
```

When reading the results, handle the situation where the key does not exist based on the `Option<T>` returned by the interface. Do not assume that every search will be successful.
