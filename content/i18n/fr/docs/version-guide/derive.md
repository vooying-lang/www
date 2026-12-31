---
subtitle: Guide des versions · Dérivés
---

# dérivé

`#[derive(Clone)]` et les fonctionnalités de la famille Copy correspondantes sont implémentées par synthèse de champs, et les impl manuscrites ont toujours la priorité. Les paramètres génériques obtiendront les contraintes nécessaires, et le fait que l'instance satisfasse à la copie est déterminé de manière récursive par les paramètres réels spécifiques.

Des interdictions telles que `#[derive(!Clone)]` sont utilisées pour empêcher explicitement la synthèse. Le protocole de dérivation comporte des vérifications de cible, de champ et de nom réservé, et aucun nom ne peut être considéré comme dérivable.
