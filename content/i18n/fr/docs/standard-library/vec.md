---
subtitle: Bibliothèque standard · Utilisation de Vec
---

# Utiliser Vec

`Vec<T>` convient aux scénarios qui nécessitent l'ajout d'éléments, la lecture par position et le déplacement séquentiel :

```vy
let mut values = Vec::<i64>::new();
values.push(10);
values.push(20);
values.push(30);

println(values.len());
```

`len()` renvoie le nombre d'éléments. Vous pouvez utiliser `into_iter()` pour le parcours. Si vous devez conserver le conteneur d'origine, utilisez la méthode d'accès qui ne consomme pas le conteneur.
