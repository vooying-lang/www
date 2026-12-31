---
subtitle: Coroutines, canaux et acteurs sans pile
intro: Utilisez spawn et .await pour clarifier le démarrage et la suspension des tâches, et comprendre la concurrence structurée et les limites d'exécution actuelles.
points:
  - JoinHandle et Annuler
  - Chaînes et acteurs
  - Limites actuelles des capacités d'exécution multicœurs
---

# Modèle de concurrence

vylang unifie l'exécution asynchrone avec des coroutines sans pile. Le démarrage, la suspension, l’attente et l’annulation des tâches sont tous clairement visibles dans le code source. Les limites sont établies par défaut via le passage de messages et les primitives de synchronisation de mémoire partagée sont réservées aux scénarios sensibles aux performances.

> Contenu basé sur : `docs/grammar.md` §25, `docs/concurrency.md`, `docs/async-native.md` et `docs/capability-matrix.md`. Ce chapitre sépare la sémantique du langage des capacités actuelles de l'exécuteur.

## deux marqueurs visibles

- `spawn` : point de départ de la tâche, renvoie `JoinHandle<T>`.
- `.await` : le point de suspension sémantique, les canaux, les minuteries et les E/S suivent tous cette règle.

```vy
fn worker() {
    timer::sleep(1ms).await;
    println("worker woke");
}

fn main() {
    let h = spawn worker() as "worker";
    match h.wait().await {
        Ok(_) => println("joined"),
        Err(_) => println("task failed"),
    }
}
```

Lorsque `.await` apparaît dans le corps de la fonction, elle peut être déduite comme une fonction pouvant être suspendue, ou `async fn` peut être utilisée explicitement. `spawn` fait toujours référence aux tâches coroutines et les threads CPU nus utilisent `thread`. Les deux ne se mélangent pas.

## JoinHandle et erreur de tâche

`h.wait().await` renvoie `Result<T, TaskError>`. Les paniques de tâches sont converties en erreurs de tâches au lieu de se propager directement à l'ensemble de l'exécuteur. La jointure est une opération finale et le même handle ne peut pas attendre le résultat à plusieurs reprises.

Les paramètres de tâche nécessitent une appropriation claire. Les emprunts inter-tâches sont strictement limités et doivent être transmis par transfert de valeur, conteneur ou canal partagé ; `.await` direct au sein de la même tâche n’équivaut pas à un partage entre tâches.

## Concurrence structurée et annulation

- `scope` effectue l'annulation et la fusion en quittant la portée lexicale.
- `CancelToken` est utilisé pour la propagation d’annulation collaborative.
- `Deadline` est utilisé pour limiter le délai d'exécution et sera annulé en cas d'expiration du délai.
- `select` est utilisé pour attendre plusieurs résultats simultanés.
- `h.cancel()` est utilisé pour l'annulation du handle, et le nettoyage des tâches doit toujours suivre les contrats de domaine de suppression et d'exécution correspondants.

## Chaînes, acteurs et synchronisation

| mécanisme | Utilisations typiques |
|---|---|
| `Mpsc`、`MpscUnbounded` | Messagerie multiproducteur et consommateur unique |
| `Rendezvous`、`Oneshot` | Rendez-vous et résultats ponctuels |
| `Broadcast`、`Watch` | Diffusez et partagez le dernier statut |
| Actor Mailbox | Boîte aux lettres de messages d'acteur |
| `select`、`scope` | Gestion simultanée des attentes et du cycle de vie |

Le modèle d'acteur absorbe des idées matures en matière de tolérance aux pannes, notamment la stratégie de liaison, de surveillance, de supervision et de redémarrage. Les verrous asynchrones, les sémaphores, Notify et Barrier peuvent être utilisés dans des scénarios de mémoire partagée, mais la transmission de messages est toujours recommandée par défaut.

## parallélisme des données

`pfor` exprime le bouclage parallèle, et `reduce` et `reduce_det` expriment la réduction. Choisissez une réduction déterministe lorsque des résultats reproductibles sont requis.

```vy
let total = pfor i in 0..n reduce_det(0, |x, y| x + y) {
    i + 1
};
```

## limite actuelle de la capacité d'exécution

Actuellement, il existe des coroutines, des canaux, des acteurs, des primitives de synchronisation et des implémentations de plan de contrôle natifs à thread unique. Le dernier `async-native.md` enregistre également la première répartition d'exécution par cœur : `spawn_on` peut soumettre des tâches à de véritables threads de travail, publier des résultats et réveiller JoinHandle.

Cela ne signifie toujours pas que l’exécution multicœur universelle soit complète. La planification du vol de tâches, le canal/acteur cross-core complet, le recyclage unifié, la réponse aux événements et la matrice complète des pannes sont encore en construction ; `spawn_on` ne peut pas être déclaré car toutes les fonctionnalités inter-cœurs sont prêtes.

Ensuite, [En savoir plus sur les types avancés](/docs/intermediate/data-types).
