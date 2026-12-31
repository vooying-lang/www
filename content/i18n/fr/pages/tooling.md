---
subtitle: "Une seule chaîne d’outils du début à la fin : installation en une ligne, binaires précompilés et compilation depuis les sources."
---

# Chaîne d'outils

> La version de prévisualisation est encore en développement ; réservez-la à l’apprentissage ou aux tests de syntaxe. Pour figer une version, précisez un numéro de version à la fin de la commande.

## Installer et mettre à jour en une ligne

Comme Rust, l’installation passe par un script shell : **installation et mise à jour utilisent exactement la même commande**. Exécutez-la une fois pour installer, puis relancez la même commande à tout moment pour passer à la dernière préversion sans désinstallation manuelle. Le script détecte automatiquement votre système d’exploitation et votre architecture CPU.
```bash
curl --proto '=https' --tlsv1.2 -sSfL https://raw.githubusercontent.com/vooying-lang/vyc_preview/main/install.sh | sh
```

Par défaut, les fichiers sont installés dans `~/.local/bin`. Si `vyc` est introuvable, vérifiez que ce dossier est dans votre `PATH` (ajoutez `export PATH="$HOME/.local/bin:$PATH"` à `~/.bashrc` ou `~/.zshrc`).

Pour installer ou revenir à une version précise (par exemple `0.27`), passez `--version` après le pipe :
```bash
curl --proto '=https' --tlsv1.2 -sSfL https://raw.githubusercontent.com/vooying-lang/vyc_preview/main/install.sh | sh -s -- --version 0.27
```

## Installer via le fichier binaire

Vous pouvez aussi télécharger manuellement les binaires depuis la page Releases de [vooying-lang/vyc_preview](https://github.com/vooying-lang/vyc_preview) et les placer dans un dossier de votre `PATH`. Les fichiers sont nommés selon **système d’exploitation + architecture CPU** :

| Système | Architecture CPU | Fichier binaire |
|---|---|---|
| Linux | x86_64 | `vyc-x86_64-unknown-linux-gnu` |
| Linux | aarch64 / ARM64 | `vyc-aarch64-unknown-linux-gnu` |
| macOS | Apple Silicon (arm64) | `vyc-aarch64-apple-darwin` |
| macOS | Intel (x86_64) | `vyc-x86_64-apple-darwin` |
| Windows | x86_64 | `vyc-x86_64-pc-windows-msvc.exe` |

> La cible entièrement prise en charge aujourd’hui est **Linux x86-64**. Les autres combinaisons système/architecture sont planifiées ; vérifiez sur la page Releases les fichiers effectivement publiés.

Pour Linux x86-64, déplacez le binaire téléchargé dans `~/.local/bin` et rendez-le exécutable :
```bash
mkdir -p ~/.local/bin
mv ~/Downloads/vyc-x86_64-unknown-linux-gnu ~/.local/bin/vyc
chmod +x ~/.local/bin/vyc
```

Vérifiez l’installation :
```bash
vyc --version
```

## Commandes principales

### `vyc run`

**Idée, courez immédiatement.**

Le mode script exécute les instructions de niveau supérieur dans l'ordre dans lequel elles sont écrites ; si main existe, il est appelé ultérieurement. Convient pour une vérification rapide, des scripts automatisés et des expériences linguistiques.

```bash
vyc run hello.vy
```

- déclaration de niveau supérieur
- Paramètres du script args()
- Front-end de langage partagé

### `vyc check`

**Erreur, s'arrête avant de fonctionner.**

Effectuez la résolution de noms, la vérification de type et l’analyse sémantique statique. Le système de diagnostic unifié permet aux problèmes d'avoir des emplacements clairs, des codes d'erreur et des indices de correction.

```bash
vyc check hello.vy
```

- Vérification du type à largeur fixe
- Analyse de la propriété et des emprunts
- diagnostic structuré

### `vyc exe`

**Code source, direct vers natif.**

Générez un ELF natif grâce à une optimisation complète de milieu de gamme et à un pipeline de code machine. Capacités d’assemblage et de liaison autoproduites, sans recourir à des assembleurs externes.

```bash
vyc exe --gc=auto hello.vy
```

- ELF natif
- Génération de code parallèle
- Stratégie de mémoire à trois niveaux

### `vy build`

**D'un seul fichier à un projet complet.**

Un portail de build orienté projet qui prend en charge les espaces de travail, les dépendances de chemin, l'orchestration déterministe des tâches et la mise en cache adressée par contenu.

```bash
vy build -R
```

- Aménagement de l'espace de travail
- cache delta
- Construction reproductible

### Deux workflows, une implémentation

`vyc` est orienté vers les outils de compilation et de fichier unique, et `vy` est orienté vers la construction de projets. Les deux partagent des options de construction et des entrées d’exécution pour éviter la dérive sémantique entre les différentes commandes.

## Compiler depuis les sources

Le compilateur actuel est construit à l'aide de la chaîne d'outils Rust. Après avoir cloné ou entré dans le répertoire du projet vylang, démarrez à partir du code source.

**Environnement :** chaîne d'outils Rust · Linux x86-64

```bash
cargo build --release
```

```vy
fn main() {
    println!("Hello, vylang!");
}
```

```bash
./target/release/vyc run hello.vy
./target/release/vyc exe hello.vy
```

[Afficher la documentation technique complète](/docs)

## Questions fréquentes

À propos du positionnement du langage, du modèle de sécurité et des limites actuelles de mise en œuvre.

### Quelle est la relation entre vylang et Rust et C++ ?

vylang est un langage de programmation système conçu indépendamment, et non une interface pour Rust ou C++. Il attache également une grande importance à la sécurité de la mémoire et aux performances natives, mais il est conçu indépendamment de la syntaxe, des types, du pipeline de compilation jusqu'au runtime. Le compilateur actuel est implémenté dans Rust et l'objectif final est d'utiliser vylang pour terminer le bootstrap.

### Après avoir éteint le GC, la sécurité de la mémoire peut-elle toujours être assurée ?

Les trois vitesses partagent le même ensemble de règles statiques de propriété et d’emprunt. --gc=off désactive simplement le service GC d'exécution. Les valeurs normales sont publiées le plus tôt possible et le stockage gratuit est réutilisé. Il ne désactive pas la saisie ni le contrôle d'emprunt. La famille Gc est explicitement rejetée par le compilateur dans ce paramètre.

### vylang s'appuie-t-il sur un backend de compilation ou un assembleur externe ?

Pas dépendant. Le pipeline natif actuel couvre l'analyse lexicale, l'analyse syntaxique, la vérification du type et de l'emprunt, l'optimisation, le code machine et la génération ELF. Les capacités d’assemblage et de liaison autoproduites sont l’une des conceptions principales du projet.

### Sur quelles plateformes est-il disponible actuellement ?

L'implémentation complète actuelle cible Linux x86-64. D'autres architectures, des systèmes d'exploitation autonomes, intégrés et autres sont des systèmes cibles enregistrés et des voies de mise en œuvre ultérieures, et le site officiel ne les indiquera pas comme étant déjà disponibles.

### Le vylang est-il adapté aux scripts ou aux grands projets ?

Les deux flux de travail sont intégrés à la conception : l'exécution vyc fournit une exécution de script légère, l'exe vyc génère des programmes natifs et vy build est responsable de l'espace de travail, des dépendances et des versions reproductibles. Le projet est encore en évolution et doit être évalué en fonction de la portée actuelle de la mise en œuvre avant d'être sélectionné pour une utilisation dans un environnement de production.
