---
subtitle: Befehlszeilenhandbuch · Statische Prüfung und native Ausgabe
---

# Statische Prüfung und native Ausgabe

```bash
vyc check hello.vy
vyc exe --gc=auto hello.vy
```

`check` und `exe` verwenden denselben Falt-/Prüfpfad wieder. Die native Ausgabe unterliegt weiterhin Optimierungen, Drops, Effekten, Coroutinen, Schutzmaßnahmen und dualen Backend-Pipelines.
