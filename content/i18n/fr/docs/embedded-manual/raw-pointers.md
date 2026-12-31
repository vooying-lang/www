---
subtitle: Manuel intégré · Pointeurs bruts et limites dangereuses
---

# Pointeurs bruts et limites dangereuses

Les déréférencements de pointeurs bruts, les opérations externes partielles, `unchecked`, la vérification hors limites et le bouclage de débordement font partie des limites sous-jacentes qui doivent être explicitement sélectionnées.

Le code sécurisé ne peut pas s'appuyer sur ces trappes de secours pour masquer les problèmes de propriété, d'alias ou de cycle de vie. Les formulaires non mis en œuvre doivent être rejetés haut et fort, plutôt que de revenir automatiquement à un comportement indéfini.
