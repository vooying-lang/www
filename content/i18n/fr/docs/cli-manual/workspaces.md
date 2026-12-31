---
subtitle: Manuel de ligne de commande · Espace de travail et dépendances
---

# Espace de travail et dépendances

`vy.toml`, le code source et le `vy.lock` en option constituent le projet. Les membres de l'espace de travail sont mappés à des DAG d'action déterministes et les dépendances sont exécutées avant les consommateurs ; la même vague de dépendance peut être exécutée en parallèle, et les résultats sont toujours agrégés dans un ordre déterministe.

Les identités des packages, les interfaces et les instantanés de code source dont dépend le chemin seront saisis dans l'empreinte digitale de construction. Les extractions de registre, `build.vy` et les incréments au niveau sémantique sont actuellement encore incomplets.
