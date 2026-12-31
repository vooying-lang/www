---
subtitle: Manuel de langue · Valeurs nulles et échec
---

# Valeurs nulles et échec

vylang n’a pas de référence nullable. Utilisez `Option<T>` lorsque la valeur peut ne pas exister, utilisez `Result` lorsque l'opération peut échouer. Par exemple, après lecture du premier élément d’une liste, deux cas peuvent être traités explicitement :

```vy
match values.first() {
    Some(value) => println(value),
    None => println("empty"),
}
```

Chapitre suivant, [Fonctions d'apprentissage et fermetures] (/docs/beginner/functions).
