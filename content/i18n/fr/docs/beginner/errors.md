---
subtitle: Codes d'erreur courants et méthodes de dépannage
intro: Comprenez la signification des erreurs de compilation courantes et trouvez des instructions de correction à partir du code d'erreur, de l'emplacement et de la description du code source.
points:
  - Lecture des codes d'erreur et des emplacements de diagnostic
  - Dépannage des problèmes de type, de paramètre et d'emprunt
  - Identifier les limites actuelles des capacités d'exécution
---

# Table d'index d'erreur de compilation

Les erreurs de compilation sont utilisées pour indiquer les emplacements et les règles du code source qui doivent être corrigés. Lorsque vous rencontrez une erreur, lisez d'abord le code d'erreur, l'emplacement du code source et les instructions suivantes, puis commencez le dépannage à partir de la première erreur.

## Exécuter des vérifications statiques

Après avoir modifié le programme, exécutez :

```bash
vyc check hello.vy
```

La vérification statique détectera les problèmes liés aux noms, types, paramètres, propriétés et limites de capacités avant d'exécuter le programme. Lorsque plusieurs erreurs se produisent successivement, les erreurs suivantes peuvent être provoquées par la première erreur.

## Codes d'erreur courants

| code d'erreur | raisons possibles | Direction de l'enquête |
|---|---|---|
| `E0322` | Utilisation du nom de type numérique unifié obsolète | Utilisez plutôt des types à largeur fixe tels que `i64`, `u64`, `f64`. |
| `E0316` | La méthode appelée n'est pas prise en charge par le tableau ou la tranche | Vérifiez le type de récepteur, le nom de la méthode et les interfaces disponibles |
| `E0318` | Le type n'a pas de fonction associée correspondante ou les paramètres d'appel ne répondent pas aux exigences. | Vérifiez les chemins de type, les noms de fonctions et les arguments |
| `E0202` | La profondeur de l'appel dépasse la limite supérieure de sécurité | Recherchez les sorties récursives, les appels en boucle et les appels de tâches approfondies |
| `E0344` | L'implémentation actuelle ne prend pas en charge le passage des éléments d'énumération directement via le canal. | Transmettez plutôt des résultats scalaires ou utilisez des expressions de données indirectes |

Le code d'erreur permet de localiser la catégorie de problème. Les instructions spécifiques et l'emplacement du code source donnés par le compilateur constituent la base principale pour corriger le code.

## incompatibilité de type

Les valeurs de largeur fixe ne sont pas automatiquement converties entre elles dans toutes les scènes. Vérifiez si l'annotation de la variable, le type de paramètre et la valeur de retour sont cohérents et effectuez une conversion explicite lorsque la largeur doit être modifiée.

Les fonctions génériques doivent également satisfaire aux contraintes Trait. Si un type ne peut pas être transmis à une interface générique, vérifiez s'il possède l'implémentation requise par l'interface.

## Paramètres et appels de fonction

Les problèmes courants liés aux appels de fonction incluent l'absence de paramètres requis, un ordre incorrect des paramètres, une faute d'orthographe des arguments nommés et des chemins de fonction associés incomplets.

Vérifiez d’abord la liste des paramètres par rapport à la définition de la fonction, puis confirmez si l’appel est une fonction libre, une méthode ou une fonction associée. Lors d'un appel avec une valeur de fonction, les formes d'argument disponibles peuvent différer de celles d'un appel direct.

## Propriété et emprunt

La liaison d'origine ne peut pas continuer à être utilisée une fois la valeur déplacée ; l'emprunt en lecture seule et l'emprunt variable ne peuvent pas entrer en conflit. Lorsque vous rencontrez des erreurs associées, vous pouvez :

- Réduire la portée des emprunts.
- Ajustez l'endroit où le mouvement se produit.
- Clonez explicitement lorsque des valeurs indépendantes sont nécessaires.
- Réorganiser l’ordre d’accès aux données.

`mut` autorise uniquement les modifications de liaison et ne contourne pas les règles de déplacement ou d'emprunt.

## Limites de capacité actuelles

Certaines syntaxes ou formes de données ne sont disponibles que dans certains modes d'exécution. La couverture peut varier pour `vyc check`, `vyc run` et `vyc exe`.

Lorsque vous rencontrez un rejet clair de capacité, vous devez ajuster l'expression des données ou la méthode d'exécution en fonction de la description de l'erreur, ne pas ignorer l'erreur et continuer l'exécution.

Revenez au [Guide linguistique du débutant](/docs/beginner/langue) ou continuez à [Tests et validation d'apprentissage](/docs/beginner/testing).
