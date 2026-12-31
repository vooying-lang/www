---
subtitle: Table d'index des erreurs de compilation · Codes d'erreur courants
---

# Codes d'erreur courants

| code d'erreur | raisons possibles | Direction de l'enquête |
|---|---|---|
| `E0322` | Utilisation du nom de type numérique unifié obsolète | Utilisez plutôt des types à largeur fixe tels que `i64`, `u64`, `f64`. |
| `E0316` | La méthode appelée n'est pas prise en charge par le tableau ou la tranche | Vérifiez le type de récepteur, le nom de la méthode et les interfaces disponibles |
| `E0318` | Le type n'a pas de fonction associée correspondante ou les paramètres d'appel ne répondent pas aux exigences. | Vérifiez les chemins de type, les noms de fonctions et les arguments |
| `E0202` | La profondeur de l'appel dépasse la limite supérieure de sécurité | Recherchez les sorties récursives, les appels en boucle et les appels de tâches approfondies |
| `E0344` | L'implémentation actuelle ne prend pas en charge le passage des éléments d'énumération directement via le canal. | Transmettez plutôt des résultats scalaires ou utilisez des expressions de données indirectes |

Le code d'erreur permet de localiser la catégorie de problème. Les instructions spécifiques et l'emplacement du code source donnés par le compilateur constituent la base principale pour corriger le code.
