---
subtitle: Bibliothèque standard · Conteneurs communs
---

# Conteneurs communs

La bibliothèque standard fournit des conteneurs communs, des fonctionnalités de traitement de texte, de mathématiques, de fichiers et de système. Le type de bibliothèque peut être utilisé directement, et les fonctions organisées par module sont appelées via le nom du module, sans écriture supplémentaire `use std`.


| taper | utiliser |
|---|---|
| `Vec<T>` | Un ensemble de valeurs du même type qui peuvent croître |
| `String` | Texte UTF-8 pouvant s'agrandir |
| `HashMap<K, V>` | Trouver la valeur correspondante par clé |
| `HashSet<T>` | Enregistrer des valeurs uniques |
| `Deque<T>` | Prend en charge les séquences de lecture et d'écriture des deux extrémités |

`Option<T>` est utilisé pour les valeurs d'expression qui peuvent être absentes et `Result` est utilisé pour les opérations d'expression qui peuvent échouer. Lors de la lecture d'un conteneur ou d'un fichier, ces cas doivent être traités en fonction du type de retour de l'interface.
