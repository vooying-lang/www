---
subtitle: Positionnement du projet, principes de conception et description de la marque.
---

# À propos de Vooying Language

Vooying Language (en anglais **vooying-lang**, appelé **vylang**) est un langage de programmation système conçu indépendamment. Les implémentations de langage, les compilateurs, les environnements d'exécution et les chaînes d'outils évoluent autour du même objectif : faire en sorte que la sécurité, les performances et l'expressivité ne soient plus un compromis.

## Marque et nom

- Nom chinois : **Vooying Language**
- Nom anglais : **vooying-lang**
- Abréviation courante : **vylang**
- Commande du compilateur : `vyc`
- Commande de génération de projet : `vy`
- Extension du fichier source : `.vy`

## principes de conception

### Le coffre-fort est la valeur par défaut

La propriété, la vérification d'emprunt, les références non nulles et les expressions d'échec explicites constituent la base du langage. Les fonctionnalités de sécurité ne sont pas des plug-ins facultatifs, ni des outils d’analyse complémentaires après coup.

### Arrivez directement chez vous

De l'analyse lexicale et de la vérification de type au code machine et ELF, le pipeline de compilation est contrôlé de manière autonome. La conception du langage et la génération de code peuvent co-évoluer autour des mêmes objectifs sémantiques.

### Des limites claires pour le projet

Maintenance en couches des spécifications du langage, des compilateurs, des familles de bibliothèques, des environnements d'exécution et des chaînes d'outils. Les capacités actuelles et les itinéraires futurs sont marqués séparément, sans utiliser de langage marketing pour masquer les limites de mise en œuvre.

## Statut actuel

L'objectif actuel de mise en œuvre complète du projet est **Linux x86-64**. Le compilateur est actuellement implémenté dans Rust et l'objectif à long terme est d'être démarré par vylang.

## Maintenance du contenu

Les documents de ce site Web sont rédigés en Markdown, et la maintenance du contenu est complétée par la modification des fichiers sources `content/docs` et `content/pages` dans le projet.
