---
subtitle: Manuel de ligne de commande · Vérification statique et sortie native
---

# Vérification statique et sortie native

```bash
vyc check hello.vy
vyc exe --gc=auto hello.vy
```

`check` et `exe` réutilisent le même chemin de pliage/vérification. La sortie native continue de subir des optimisations, des suppressions, des effets, des coroutines, des protections et des pipelines doubles backend.
