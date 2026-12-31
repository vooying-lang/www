---
subtitle: Manuel de ligne de commande · Construction de projet et préréglages
---

# Construction du projet et préréglages

```bash
vy build -D
vy build -R
vy build -Rs
vy build -Rf
vy build -Rsmall
```

| Défaut | position |
|---|---|
| `-D` | Déboguer, en donnant la priorité à la vitesse d'itération ; avertira clairement de la dégradation des chèques d'emprunt |
| `-R` / `-Rs` | ReleaseSafe, conserve les fichiers de sécurité de production entièrement vérifiés |
| `-Rf` | ReleaseFast, fermez explicitement la vérification correspondante |
| `-Rsmall` | ReleaseSmall, orienté vers l'optimisation du volume du produit final |

Le produit est écrit dans `target/<档>/<name>` tel que configuré. Les paramètres de profil personnalisé, d'optimisation, d'inspection et de volume sont partagés par `vy` et `vyc build`.
