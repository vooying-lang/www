---
subtitle: Propriété, emprunt et troisième recyclage
intro: La propriété, la vérification des emprunts et l’inférence à vie constituent ensemble le fondement de la sécurité de la mémoire.
points:
  - Modèle de référence unifié
  - Libération anticipée et recyclage de troisième niveau
  - Rc, Arc et Arène
---

# Gestion de la mémoire

La sécurité de la mémoire de vylang est garantie par une combinaison de propriété, de sémantique de déplacement, de contrôles d'emprunt, d'inférence de région et de contrôles d'exécution explicites. Les stratégies de recyclage peuvent être sélectionnées scénario par scénario, mais les disciplines de sécurité statiques sont toujours cohérentes.

> Base de contenu : `docs/grammar.md` §11, §26, §27, `docs/memory-safety-plan.md` et `docs/capability-matrix.md`. La v2.1 dans `docs/gc-tiers.md` appartient à la conception cible et ce chapitre ne la mélange pas avec le comportement actuel.

## Propriété, déplacement et copie

Les valeurs non scalaires se déplacent par défaut. Une fois la propriété transférée, la liaison originale ne peut plus être utilisée, ce qui évite des libérations répétées et un accès suspendu à la source.

`mut` autorise uniquement la modification de liaison en cours et ne modifie pas les règles de déplacement. Lorsque des valeurs indépendantes sont requises, le comportement de copie est défini par le type `clone()` ; `Rc<T>.clone()` clone le handle partagé, pas la charge utile de la copie complète.

La destruction des valeurs ordinaires est basée sur le dernier point d'utilisation. Le compilateur utilise l'analyse des flux de données pour déterminer où une valeur n'est plus utilisée et planifie sa publication en conséquence.

## Emprunts et modèles de référence unifiés

`&T` exprime un emprunt en lecture seule et `&mut T` exprime un emprunt variable. La vérification d'emprunt analyse la source de référence et la plage valide sur le flux de contrôle pour garantir que la relation empruntée est toujours sûre.

La plupart du code repose sur l'inférence pour fonctionner. Lorsqu'une référence entre dans une structure, le compilateur introduit automatiquement la vérification des régions via la classification des types, sans que l'utilisateur ait besoin d'activer un autre commutateur de fonction ; Ce n'est que lorsque l'inférence ne peut pas être levée d'ambiguïté qu'une annotation explicite minimale de la région est requise.

## Trois niveaux de recyclage actuels

| engrenage | Mode de travail actuel | Scénarios applicables |
|---|---|---|
| `auto` | Les allocations dont il est prouvé qu'elles peuvent être libérées de manière anticipée en toute sécurité sont libérées au dernier point d'utilisation, et le reste est collecté par le ramassage des ordures. | Mode sans souci par défaut |
| `explicit` | Les valeurs ordinaires sont publiées au dernier point d'utilisation et le tas GC transporte des données partagées telles que les familles Rc/Arc et Gc. | Assurez-vous d'accorder la même attention à la libération et à l'expression partagée |
| `off` | Désactivez le collecteur et les services GC globaux, libérez les valeurs ordinaires le plus tôt possible et réutilisez le stockage gratuit | Comportement déterministe des ressources par rapport à l'absence de GC |

Sélectionné via les paramètres de compilation :

```bash
vyc exe --gc=auto app.vy
vyc exe --gc=explicit app.vy
vyc exe --gc=off app.vy
```

Propriété des actions de troisième vitesse et discipline d'emprunt. Le fichier `off` rejette explicitement la famille de types Gc ; la sémantique de partage explicite de Rc/Arc/Weak n'est pas le même concept que la famille Gc.

## Expression de sécurité et de défaillance nulle

`Option<T>` est utilisé lorsque la valeur peut être absente et `Result` est utilisé lorsque l'opération peut échouer. Les risques tels que les indices, les pops vides, les débordements, etc. sont traités par des contrôles statiques ou des erreurs d'exécution déterministes et ne se présentent pas comme un comportement indéfini.

```vy
match values.first() {
    Some(value) => println(value),
    None => println("empty"),
}
```

## Partage explicite avec Arena

- `Rc<T>` est utilisé pour le partage de domaine à thread unique ou à exécution unique.
- `Arc<T>` est utilisé pour le partage cross-thread qui satisfait aux contraintes d'envoi/synchronisation.
- La propriété partagée ne fournit pas automatiquement une mutabilité partagée, les modifications nécessitent toujours des protocoles de mutabilité ou de synchronisation internes explicites.
- Arena est utilisé pour les allocations zonées avec un cycle de vie uniforme et empêche les valeurs de la zone de franchir les limites de sécurité grâce aux contrôles d'évasion.

## Comment confirmer les capacités actuelles

La couverture des capacités de mémoire varie selon le domaine d'exécution. `docs/capability-matrix.md` enregistre les preuves de test de vérification, d'interprète, de backend de texte, d'ELF autoproduit, nus et hébergés respectivement ; le statut cible dans la feuille de route ne peut pas être directement considéré comme un support actuel.

Ensuite, [Comprendre le modèle de concurrence et ses limites d'exécution actuelles] (/docs/intermediate/concurrency).
