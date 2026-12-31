---
subtitle: Bibliothèque standard · Gestion des fichiers et des échecs
---

# Gestion des fichiers et des pannes

Les capacités de fichiers se trouvent dans le module `fs`. La lecture et l'écriture renverront `Result`, et l'appelant doit gérer explicitement le succès et l'échec :

```vy
match fs::read("hello.txt") {
    Ok(text) => println(text),
    Err(error) => println(error),
}
```

Les interfaces de fichiers et de système dépendent de l'environnement hôte. Lorsque vous ciblez du bare metal ou d’autres environnements restreints, vous devez d’abord confirmer si les fonctionnalités correspondantes sont disponibles.
