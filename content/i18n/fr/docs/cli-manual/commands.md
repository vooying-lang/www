---
subtitle: Manuel de ligne de commande · Aperçu rapide des commandes actuelles
---

# Vérification rapide de la commande actuelle

`vyc` est l'entrée vers les compilateurs et les outils à fichier unique, tandis que `vy` est orienté vers la construction de projets et la gestion de packages. Les deux évoluent dans le même entrepôt et version. `vy` réutilise la construction et l'implémentation du cache via l'interface de la bibliothèque du compilateur, au lieu de démarrer le sous-processus `vyc` ou de dupliquer le pipeline de compilation.

> Contenu basé sur : `docs/build.md`, `docs/scripting.md`, `docs/grammar/toolchain/` et `docs/size.md`. Ce chapitre répertorie uniquement l'implémentation actuelle en tant que commandes disponibles, et les capacités de planification sont expliquées séparément.


| Commande | utiliser | Statut actuel |
|---|---|---|
| `vyc run file.vy` | Exécution de l'interpréteur de traversée d'arbre | Réalisé |
| `vyc check file.vy` | Vérification sémantique statique | Réalisé |
| `vyc exe file.vy` | Générer un ELF natif | Réalisé |
| `vyc build` | Fichier unique et entrée de build compatible | Réalisé |
| `vy build` | espace de travail et construction de projets | Implémenté, l'extraction du registre n'a pas encore été implémentée |
| `vy test` | Test de fichier ou d'espace de travail | La coupe verticale correspondante a été réalisée |
