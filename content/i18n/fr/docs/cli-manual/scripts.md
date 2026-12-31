---
subtitle: Manuel de ligne de commande · Exécution de script et paramètres
---

# Exécution du script et paramètres

```bash
vyc run task.vy input.txt --verbose
```

Les paramètres après le chemin du script sont lus via `args()` et le nom du script n'entre pas dans la liste des paramètres. Les paramètres du compilateur doivent être placés avant le chemin du code source.

```vy
fn main() {
    println(args());
}
```

Actuellement, le saut de ligne shebang a été mis en œuvre ; le fichier nu implicite en cours d'exécution, stdin, `vyc run --native` et `eval` en cours sont toujours enregistrés en tant que plans selon `scripting.md` et ne peuvent pas être écrits selon l'utilisation actuelle.
