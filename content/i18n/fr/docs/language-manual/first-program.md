---
subtitle: Manuel de langue · Premier programme
---

# premier programme

Ce guide est destiné aux lecteurs qui découvrent vylang. Il vous suffit de préparer un fichier `.vy` pour écrire, exécuter et comprendre votre premier programme.


Nouveau `hello.vy` :

```vy
fn main() {
    println("Hello, vylang!");
}
```

`fn` déclare une fonction, `main` est le point d'entrée du programme et `println` génère une ligne de texte sur le terminal. Exécutez la commande suivante :

```bash
vyc run hello.vy
```

Lorsque vous devez générer des programmes natifs, utilisez :

```bash
vyc exe hello.vy
```
