---
subtitle: Guide de gestion des versions · Modèle de gestion des versions linguistiques
---

# modèle de version linguistique

La version linguistique utilise le format `0.N.P`, et la version linguistique et la version du package ne sont pas confondues dans la phase pré-1.0 actuelle.

La priorité est la suivante :

1. Dossier de référence de `lang-version`.
2. `vy.toml` dans `[package] lang-version`.
3. La version linguistique par défaut du compilateur.

Le compilateur conserve également un historique des versions pris en charge. L'ensemble de versions pris en charge détermine la plage de déclaration légale. La dernière version prise en charge constitue la limite supérieure de la fonctionnalité. La version linguistique par défaut détermine uniquement la version utilisée pour les fichiers non déclarés.
