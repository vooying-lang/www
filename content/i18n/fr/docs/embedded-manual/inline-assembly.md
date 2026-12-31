---
subtitle: Manuel intégré · Assemblage en ligne
---

# assemblage en ligne

L'assemblage en ligne prend uniquement le chemin de compilation natif et l'interpréteur le rejettera explicitement. Pour les dialectes sélectionnés `#[asm_syntax(intel)]` et `#[asm_syntax(att)]`, les registres cibles, les contraintes et les opérations de mémoire doivent respecter les limites ABI et de sécurité correspondantes.

La capacité d'assemblage en ligne ne signifie pas que toutes les instructions, toutes les cibles et tous les domaines d'exécution sont pris en charge. Le formulaire spécifique est soumis à `docs/inline-asm.md` et à des tests.
