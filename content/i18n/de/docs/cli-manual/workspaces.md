---
subtitle: Befehlszeilenhandbuch · Arbeitsbereich und Abhängigkeiten
---

# Arbeitsbereich und Abhängigkeiten

`vy.toml`, Quellcode und optional `vy.lock` bilden das Projekt. Arbeitsbereichsmitglieder werden deterministischen Aktions-DAGs zugeordnet und Abhängigkeiten werden vor Verbrauchern ausgeführt. Dieselbe Abhängigkeitswelle kann parallel ausgeführt werden und die Ergebnisse werden weiterhin in einer deterministischen Reihenfolge aggregiert.

Die Paketidentitäten, Schnittstellen und Quellcode-Snapshots, von denen der Pfad abhängt, werden in den Build-Fingerabdruck eingegeben. Registry-Pulls, `build.vy` und Inkremente auf semantischer Ebene sind derzeit noch unvollständig.
