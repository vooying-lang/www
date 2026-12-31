---
subtitle: Ouvrez le terminal, copiez quelques lignes de commandes et vous pourrez installer Vooying Language sans aucune connaissance.
intro: Utilisez la ligne de commande pour terminer l'installation, vérifier et exécuter le premier programme.
points:
  - Comment ouvrir un terminal dans trois systèmes majeurs
  - Script en un clic ou installation binaire manuelle
  - Configuration PATH et premier programme
---

# Installer Vooying Language

L'installation de la chaîne d'outils Vooying Language nécessite uniquement une fenêtre "Terminal". Chaque étape ci-dessous comporte des commandes et des rendus, il suffit de copier, coller et appuyer sur Entrée.

Vous pouvez également accéder d'abord à la [Page Outils](/tooling) pour vérifier les packages d'installation et les versions de chaque plate-forme ; si vous souhaitez utiliser la ligne de commande pour le faire en un seul clic, regardez simplement vers le bas.

## Étape 1 : Ouvrez votre terminal

"Terminal" (Terminal/PowerShell) est une fenêtre noire dans laquelle vous saisissez des commandes de texte et appuyez sur Entrée pour les exécuter. Choisissez une méthode d'ouverture en fonction de votre système informatique :

![Comparaison des méthodes d'ouverture de terminaux dans trois systèmes majeurs](/images/docs/installation/open-terminal.png)

- **Windows** : Appuyez sur `Win + X` puis sur `A` (ou cliquez avec le bouton droit sur le bouton Démarrer et sélectionnez « Terminal ») ; vous pouvez également appuyer sur `Win` pour rechercher `powershell` et l'ouvrir.
- **macOS** : appuyez sur `Command (⌘) + 空格`, saisissez `终端` ou `Terminal`, puis appuyez sur Entrée.
- **Linux** : appuyez sur `Ctrl + Alt + T` ou recherchez `terminal` / `终端` dans le menu de l'application.

> Remarque pour les utilisateurs Windows : le script en un clic ci-dessous utilise `sh` pour s'exécuter, veuillez l'exécuter dans le terminal **Git Bash** ou **WSL (sous-système Linux)** ; si vous utilisez uniquement le PowerShell fourni avec le système, veuillez consulter directement la section « Windows : Télécharger les fichiers binaires pour l'installation » ci-dessous.

## Étape 2 : Installation en un clic (Linux / macOS / WSL / Git Bash)

Copiez l'intégralité de la ligne de commande ci-dessous (la même que celle fournie sur la page de l'outil) :

```bash
curl --proto '=https' --tlsv1.2 -sSfL https://raw.githubusercontent.com/vooying-lang/vyc_preview/main/install.sh | sh
```

Collez-le dans le terminal ouvert à l'étape 1 et appuyez sur Entrée pour exécuter. Le script identifiera automatiquement le système d'exploitation et l'architecture du processeur, et installera le compilateur `vyc` dans le répertoire `~/.local/bin` :

![Diagramme schématique du processus d'exécution de la commande d'installation en un clic](/images/docs/installation/install-script.png)

**Conseils pour coller :**

- Terminal Linux / Git Bash : cliquez avec le bouton droit → "Coller" ou appuyez sur `Ctrl + Shift + V` (le `Ctrl + V` normal n'est généralement pas collé dans le terminal).
- Terminal macOS : appuyez sur `Command (⌘) + V`.

**Mise à jour ultérieure ou version spécifiée :**

La même commande est utilisée pour l'installation et la mise à jour. L'exécuter à nouveau écrasera et mettra à jour vers la dernière version d'aperçu. Si vous souhaitez installer définitivement une certaine version (telle que `0.27`), utilisez ceci :

```bash
curl --proto '=https' --tlsv1.2 -sSfL https://raw.githubusercontent.com/vooying-lang/vyc_preview/main/install.sh | sh -s -- --version 0.27
```

### Windows : téléchargez les binaires à installer

Si vous n'utilisez pas Git Bash/WSL, vous pouvez l'installer manuellement dans PowerShell :

1. Ouvrez la [Tools Page](/tooling) ou [GitHub Releases](https://github.com/vooying-lang/vyc_preview/releases) et téléchargez le fichier correspondant à Windows x86_64 : `vyc-x86_64-pc-windows-msvc.exe` (sous réserve du fichier réel publié sur la page Releases).
2. Créez un nouveau répertoire dans PowerShell, déplacez-y les fichiers et renommez-les (en supposant que les fichiers soient téléchargés dans le dossier "Téléchargements") :

```powershell
mkdir $HOME\.local\bin -Force
mv $HOME\Downloads\vyc-x86_64-pc-windows-msvc.exe $HOME\.local\bin\vyc.exe
```

3. Ajoutez `%USERPROFILE%\.local\bin` au PATH : appuyez sur la touche `Win` pour rechercher "Modifier les variables d'environnement système" → cliquez sur "Variables d'environnement" → sélectionnez `Path` dans "Variables utilisateur" et cliquez sur "Modifier" → "Nouveau" → collez `%USERPROFILE%\.local\bin` → cliquez sur "OK" jusqu'au bout.
4. **Fermez le PowerShell actuel, rouvrez une nouvelle fenêtre** et passez à l'étape 3 de vérification.

> L'objectif actuel entièrement mis en œuvre est **Linux x86-64** ; d'autres systèmes et architectures sont des objectifs de planification et la disponibilité est soumise aux fichiers réels publiés sur la page des versions.

## Étape 3 : Vérifiez l'installation (y compris les solutions à la commande introuvables)

Entrez la commande suivante dans le terminal et appuyez sur Entrée :

```bash
vyc --version
```

![Vérifier le tableau de comparaison de l'installation et de la configuration PATH](/images/docs/installation/path-setup.png)

- **Affichez directement le numéro de version `vyc 0.1.0 ...`** : L'installation est réussie, passez à l'étape 4.
- **Invite `command not found` ou « vyc introuvable »** : Cela signifie que `~/.local/bin` n'a pas été ajouté à `PATH`. Exécutez les trois lignes suivantes dans l'ordre (zsh par défaut de macOS, veuillez remplacer `.bashrc` par `.zshrc`) :

```bash
echo 'export PATH="$HOME/.local/bin:$PATH"' >> ~/.bashrc
source ~/.bashrc
vyc --version
```

**Conseils supplémentaires pour les utilisateurs de macOS :** Si une fenêtre contextuelle affiche « Impossible de vérifier le développeur » lors de la première exécution, ouvrez « Paramètres système → Confidentialité et sécurité », recherchez l'invite correspondante et cliquez sur « Ouvrir quand même », puis revenez au terminal et réessayez.

## Étape 4 : Exécutez le premier programme

Créez d'abord un nouveau fichier appelé `hello.vy` avec le contenu suivant :

```vy
fn main() {
    println("Hello, vylang!");
}
```

- **Vous ne voulez pas ouvrir l'éditeur ? ** Vous pouvez directement exécuter la ligne suivante dans le terminal Linux/macOS (y compris WSL, Git Bash) pour créer automatiquement des fichiers :

```bash
printf 'fn main() {\n    println("Hello, vylang!");\n}\n' > hello.vy
```

- Si vous l'avez enregistré manuellement à l'aide du Bloc-notes ou de VS Code, veuillez d'abord utiliser `cd` dans le terminal pour entrer dans le répertoire où se trouve le fichier (par exemple, bureau : `cd ~/Desktop`, le système chinois peut être `cd ~/桌面`).

Puis exécutez :

```bash
vyc run hello.vy
```

Lorsque `Hello, vylang!` apparaît à l'écran, cela signifie que l'installation et le fonctionnement sont tous réussis !

![Image de l'exécution du premier programme Vooying](/images/docs/installation/hello-run.png)

Étape suivante : [Apprenez les bases de Vooying Language](/docs/beginner/language) ou apprenez [vyc et l'utilisation de la chaîne d'outils vy](/docs/beginner/tooling).
