---
subtitle: Eingebettetes Handbuch · Aufrufkonventionen und Links
---

# Aufrufkonventionen und Links

Der aktuelle ABI basiert auf der x86-64-Aufrufkonvention. Ganzzahl- und Gleitkommaparameter verwenden jeweils entsprechende Register, und Aggregate, die das Registerkontingent überschreiten oder die Registerklassifizierung nicht erfüllen, werden gestapelt.

Selbst erstelltes ELF kann dynamische Linkinformationen für den Import generieren und `crabi fn` exportieren, um in die dynamische Symboltabelle einzutreten. Es gibt immer noch klare Grenzen für Callback-Trampoline, teilweise importierte Funktionsreferenzen, variable Gleitkommazahlen und weitere Formen der Verknüpfung.
