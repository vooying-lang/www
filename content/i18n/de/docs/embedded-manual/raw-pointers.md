---
subtitle: Eingebettetes Handbuch · Rohzeiger und unsichere Grenzen
---

# Rohe Hinweise und unsichere Grenzen

Rohzeiger-Dereferenzierungen, teilweise externe Operationen, `unchecked`, Off-Bounds-Prüfung und Überlauf-Wraparound gehören zu den zugrunde liegenden Grenzen, die explizit ausgewählt werden müssen.

Sicherer Code kann sich nicht auf diese Notluken verlassen, um Eigentums-, Aliasing- oder Lebenszyklusprobleme zu verbergen. Nicht implementierte Formulare sollten lautstark abgelehnt werden, anstatt automatisch zu undefiniertem Verhalten zurückzukehren.
