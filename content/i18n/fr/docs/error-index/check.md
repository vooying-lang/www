---
subtitle: Compiler la table d'index des erreurs · Exécuter des vérifications statiques
---

# Exécuter des vérifications statiques

Les erreurs de compilation sont utilisées pour indiquer les emplacements et les règles du code source qui doivent être corrigés. Lorsque vous rencontrez une erreur, lisez d'abord le code d'erreur, l'emplacement du code source et les instructions suivantes, puis commencez le dépannage à partir de la première erreur.


Après avoir modifié le programme, exécutez :

```bash
vyc check hello.vy
```

La vérification statique détectera les problèmes liés aux noms, types, paramètres, propriétés et limites de capacités avant d'exécuter le programme. Lorsque plusieurs erreurs se produisent successivement, les erreurs suivantes peuvent être provoquées par la première erreur.
