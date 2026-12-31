---
subtitle: Manuel intégré · Conventions d'appel et liens
---

# Conventions d'appel et liens

L'ABI actuel est basé sur la convention d'appel x86-64. Les paramètres entiers et à virgule flottante utilisent respectivement les registres correspondants, et les agrégats qui dépassent le quota du registre ou ne répondent pas à la classification du registre sont empilés.

ELF auto-produit peut générer des informations de lien dynamique pour l'importation et exporter `crabi fn` pour entrer dans la table des symboles dynamiques. Il existe encore des limites claires pour les trampolines de rappel, les références de fonctions importées partielles, les virgules flottantes variadiques et d'autres formes de liaison.
