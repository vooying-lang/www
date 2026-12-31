---
subtitle: Befehlszeilenhandbuch · Projektkonstruktion und Voreinstellungen
---

# Projektaufbau und Voreinstellungen

```bash
vy build -D
vy build -R
vy build -Rs
vy build -Rf
vy build -Rsmall
```

| Standard | Position |
|---|---|
| `-D` | Debuggen, Iterationsgeschwindigkeit priorisieren; wird deutlich vor der Verschlechterung des Kreditschecks warnen |
| `-R` / `-Rs` | ReleaseSafe bewahrt vollständig geprüfte Produktionssicherheitsdateien auf |
| `-Rf` | ReleaseFast, schließen Sie die entsprechende Prüfung explizit |
| `-Rsmall` | ReleaseSmall, ausgerichtet auf die Optimierung des Endproduktvolumens |

Das Produkt wird wie konfiguriert in `target/<档>/<name>` geschrieben. Benutzerdefinierte Profil-, Optimierungs-, Inspektions- und Volumenparameter werden von `vy` und `vyc build` gemeinsam genutzt.
