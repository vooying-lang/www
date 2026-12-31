---
subtitle: Bibliothèque standard · Texte et chaînes
---

# Texte et chaînes

`str` représente une vue de texte immuable et `String` est utilisé dans les scénarios où le texte doit être construit ou modifié étape par étape. `String::new()` crée une chaîne vide, `push_str` ajoute du texte et `len()` renvoie le nombre d'octets.

Lors du traitement des entrées utilisateur, du contenu d'un fichier ou des données réseau, vous devez savoir que la longueur du texte est mesurée en octets et n'équivaut pas au nombre de caractères.
