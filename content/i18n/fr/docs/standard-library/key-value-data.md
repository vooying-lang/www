---
subtitle: Bibliothèque standard · Données clé-valeur
---

# données de valeur clé

`HashMap<K, V>` est utilisé pour le mappage clé-valeur et `HashSet<T>` est utilisé pour les collections de déduplication. Les paramètres génériques spécifient les types de clés et de valeurs :

```vy
let mut scores = HashMap::<str, i64>::new();
scores.put("compiler", 100);
```

Lors de la lecture des résultats, gérez la situation dans laquelle la clé n'existe pas en fonction du `Option<T>` renvoyé par l'interface. Ne présumez pas que chaque recherche sera couronnée de succès.
