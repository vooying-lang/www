---
subtitle: vyc, builds vy et reproductibles
intro: Couvre l'exécution de scripts, la vérification statique, la sortie native, les préréglages du projet, les espaces de travail et la mise en cache.
points:
  - Exécuter et vérifier les commandes
  - Créer des préréglages
  - espace de travail et mise en cache adressée par contenu
---

# Construire des outils

`vyc` est l'entrée vers les compilateurs et les outils à fichier unique, tandis que `vy` est orienté vers la construction de projets et la gestion de packages. Les deux évoluent dans le même entrepôt et version. `vy` réutilise la construction et l'implémentation du cache via l'interface de la bibliothèque du compilateur, au lieu de démarrer le sous-processus `vyc` ou de dupliquer le pipeline de compilation.

> Contenu basé sur : `docs/build.md`, `docs/scripting.md`, `docs/grammar/toolchain/` et `docs/size.md`. Ce chapitre répertorie uniquement l'implémentation actuelle en tant que commandes disponibles, et les capacités de planification sont expliquées séparément.

## Vérification rapide de la commande actuelle

| Commande | utiliser | Statut actuel |
|---|---|---|
| `vyc run file.vy` | Exécution de l'interpréteur de traversée d'arbre | Réalisé |
| `vyc check file.vy` | Vérification sémantique statique | Réalisé |
| `vyc exe file.vy` | Générer un ELF natif | Réalisé |
| `vyc build` | Fichier unique et entrée de build compatible | Réalisé |
| `vy build` | espace de travail et construction de projets | Implémenté, l'extraction du registre n'a pas encore été implémentée |
| `vy test` | Test de fichier ou d'espace de travail | La coupe verticale correspondante a été réalisée |

## Exécution du script et paramètres

```bash
vyc run task.vy input.txt --verbose
```

Les paramètres après le chemin du script sont lus via `args()` et le nom du script n'entre pas dans la liste des paramètres. Les paramètres du compilateur doivent être placés avant le chemin du code source.

```vy
fn main() {
    println(args());
}
```

Actuellement, le saut de ligne shebang a été mis en œuvre ; le fichier nu implicite en cours d'exécution, stdin, `vyc run --native` et `eval` en cours sont toujours enregistrés en tant que plans selon `scripting.md` et ne peuvent pas être écrits selon l'utilisation actuelle.

## Vérification statique et sortie native

```bash
vyc check hello.vy
vyc exe --gc=auto hello.vy
```

`check` et `exe` réutilisent le même chemin de pliage/vérification. La sortie native continue de subir des optimisations, des suppressions, des effets, des coroutines, des protections et des pipelines doubles backend.

## Construction du projet et préréglages

```bash
vy build -D
vy build -R
vy build -Rs
vy build -Rf
vy build -Rsmall
```

| Défaut | position |
|---|---|
| `-D` | Déboguer, en donnant la priorité à la vitesse d'itération ; avertira clairement de la dégradation des chèques d'emprunt |
| `-R` / `-Rs` | ReleaseSafe, conserve les fichiers de sécurité de production entièrement vérifiés |
| `-Rf` | ReleaseFast, fermez explicitement la vérification correspondante |
| `-Rsmall` | ReleaseSmall, orienté vers l'optimisation du volume du produit final |

Le produit est écrit dans `target/<档>/<name>` tel que configuré. Les paramètres de profil personnalisé, d'optimisation, d'inspection et de volume sont partagés par `vy` et `vyc build`.

## Espace de travail et dépendances

`vy.toml`, le code source et le `vy.lock` en option constituent le projet. Les membres de l'espace de travail sont mappés à des DAG d'action déterministes et les dépendances sont exécutées avant les consommateurs ; la même vague de dépendance peut être exécutée en parallèle, et les résultats sont toujours agrégés dans un ordre déterministe.

Les identités des packages, les interfaces et les instantanés de code source dont dépend le chemin seront saisis dans l'empreinte digitale de construction. Les extractions de registre, `build.vy` et les incréments au niveau sémantique sont actuellement encore incomplets.

## Mise en cache et reproductibilité

Les clés de contenu codent les types d'action, les identités de package, les cibles de construction, les faits du compilateur, les options et les instantanés de source/actif en identifiants uniques. Le code source et les ressources statiques forment un instantané fixe lors de la première lecture afin d'éviter toute incohérence entre l'arborescence syntaxique et l'empreinte digitale provoquée par les modifications du disque lors de la construction.

Les objets de cache ont des versions de format et des contrôles d'intégrité ; les objets illégaux ou endommagés ne peuvent pas être utilisés comme produits valides et le comportement de restauration est effectué selon des étapes de cache spécifiques.

Étape suivante, [Apprendre les tests et la vérification](/docs/beginner/testing).
