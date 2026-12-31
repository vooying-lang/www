# Panorama des fonctionnalités du langage vylang

vylang est un langage de programmation **sûr, au niveau du système, sans dépendance tierce et amorçable** : la sécurité est la valeur par défaut, les objectifs de performances sont zéro surcharge et l'exactitude peut contenir des preuves et être examinée.

> La page de propriétés présente une vue panoramique de la solution de conception ; l'exemple de code est une représentation schématique du formulaire de conception et les détails de syntaxe spécifiques sont soumis au document de syntaxe officiel.

## Cinq propositions fondamentales

- **Sécurisé par défaut** : la vérification de type, la vérification d'emprunt, la propriété et la gestion de la mémoire comportent conjointement des limites de sécurité.
- **Performances extrêmes** : les performances d'exécution, le volume de produits et l'utilisation des ressources sont ancrés par la mise en œuvre optimale de la même sémantique.
- **Pile complète auto-développée et autosuffisante** : le compilateur est auto-développé avec tous les pipelines, aucune dépendance tierce, et le produit ne repose pas sur des backends ou des environnements d'exécution externes.
- **Prouvable et vérifiable** : des types raffinés aux certificats de preuve, l'exactitude est portable et révisable.
- **Syntaxe élégante** : `fn`, `let mut`, `struct`, `enum`, `match`, `impl` forment un modèle mental cohérent avec une sémantique de propriété.

## 21 domaines

1. langue de base
2. Gestion des erreurs et retours de valeurs multiples
3. Gestion de la mémoire : GC en trois étapes et destruction déterministe
4. Systèmes de types : génériques, traits et dyn
5. Types raffinés et systèmes de preuve
6. Système de contrat : accord sur quatre axes de comportement, d'utilisation, de performance et d'erreur
7. système effecteur
8. Système de vérification et de preuve
9. Concurrence, exécuteurs et parallélisme
10. Vecteurs SIMD et calcul GPU
11. Domaine : Calcul scientifique embarqué
12. Métaprogrammation : macros, comptime et dérive
13. Packs de paramètres et multivaleurs génériques
14. Haute précision et valeurs numériques étendues
15. Ingénierie et organisation de projet
16. Bibliothèque standard, écologie et intégration statique
17. Capacités intégrées et sous-jacentes
18. interface multilingue
19. Enregistrement des capacités et architecture de sécurité
20. Cohérence du bootstrap et de l’exécution
21. Collaboration entre diagnostic et IA
