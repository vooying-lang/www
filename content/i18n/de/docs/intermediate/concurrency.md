---
subtitle: Stapellose Coroutinen, Kanäle und Akteure
intro: Verwenden Sie spawn und .await, um das Starten und Anhalten von Aufgaben zu klären und strukturierte Parallelität und aktuelle Ausführungsgrenzen zu verstehen.
points:
  - JoinHandle und Cancel
  - Kanäle und Schauspieler
  - Aktuelle Grenzen der Multi-Core-Ausführungsfähigkeiten
---

# Parallelitätsmodell

vylang vereint die asynchrone Ausführung mit stapellosen Coroutinen. Das Starten, Anhalten, Warten und Abbrechen von Aufgaben ist im Quellcode deutlich sichtbar. Grenzen werden standardmäßig durch Nachrichtenübermittlung festgelegt, und Synchronisierungsprimitive für gemeinsam genutzten Speicher sind für leistungsempfindliche Szenarien reserviert.

> Inhalt basiert auf: `docs/grammar.md` §25, `docs/concurrency.md`, `docs/async-native.md` und `docs/capability-matrix.md`. In diesem Kapitel wird die Sprachsemantik von den aktuellen Executor-Funktionen getrennt.

## zwei sichtbare Markierungen

- `spawn`: Startpunkt der Aufgabe, Rückgabe `JoinHandle<T>`.
- `.await`: Semantischer Suspendpunkt, Kanäle, Timer und E/A folgen alle dieser Regel.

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

Wenn `.await` im Funktionskörper erscheint, kann daraus abgeleitet werden, dass es sich um eine suspendierbare Funktion handelt, oder `async fn` kann explizit verwendet werden. `spawn` bezieht sich immer auf Coroutine-Aufgaben, und Bare-CPU-Threads verwenden `thread`. Die beiden vermischen sich nicht.

## JoinHandle- und Aufgabenfehler

`h.wait().await` gibt `Result<T, TaskError>` zurück. Aufgabenpaniken werden in Aufgabenfehler umgewandelt, anstatt sich direkt auf den gesamten Ausführenden auszubreiten. Join ist eine abschließende Operation, und dasselbe Handle kann nicht wiederholt auf das Ergebnis warten.

Aufgabenparameter erfordern eine klare Eigentümerschaft. Die aufgabenübergreifende Ausleihe unterliegt strengen Beschränkungen und sollte per Wertübertragung, gemeinsam genutztem Container oder Kanal erfolgen. Direktes `.await` innerhalb derselben Aufgabe bedeutet nicht gleichbedeutend mit der aufgabenübergreifenden gemeinsamen Nutzung.

## Strukturierte Parallelität und Stornierung

- `scope` führt beim Verlassen des lexikalischen Bereichs eine Löschung und Zusammenführung durch.
- `CancelToken` wird für die gemeinsame Stornierungsweitergabe verwendet.
- `Deadline` wird verwendet, um die Abschlusszeit einzuschränken, und wird bei einer Zeitüberschreitung abgebrochen.
- `select` wird verwendet, um auf mehrere gleichzeitige Ergebnisse zu warten.
- `h.cancel()` wird für die Handle-Stornierung verwendet, und die Aufgabenbereinigung muss weiterhin den entsprechenden Drop- und Ausführungsdomänenverträgen folgen.

## Kanäle, Akteure und Synchronisation

| Mechanismus | Typische Verwendungen |
|---|---|
| `Mpsc`、`MpscUnbounded` | Multi-Produzenten- und Single-Consumer-Messaging |
| `Rendezvous`、`Oneshot` | Rendezvous und einmalige Ergebnisse |
| `Broadcast`、`Watch` | Übertragen und teilen Sie den neuesten Status |
| Actor Mailbox | Nachrichtenpostfach des Schauspielers |
| `select`、`scope` | Gleichzeitiges Warten und Lebenszyklusmanagement |

Das Akteurmodell übernimmt ausgereifte Fehlertoleranzideen, einschließlich Link-, Überwachungs-, Supervisor- und Neustartstrategie. Asynchrone Sperren, Semaphoren, Notify und Barrier können in Shared-Memory-Szenarien verwendet werden, die Nachrichtenübermittlung wird jedoch weiterhin standardmäßig empfohlen.

## Datenparallelität

`pfor` drückt Parallelschleifen aus, und `reduce` und `reduce_det` drücken Reduktion aus. Wählen Sie die deterministische Reduktion, wenn reproduzierbare Ergebnisse erforderlich sind.

```vy
let total = pfor i in 0..n reduce_det(0, |x, y| x + y) {
    i + 1
};
```

## aktuelle Grenze der Ausführungsfähigkeit

Derzeit gibt es Single-Thread-native Coroutinen, Kanäle, Akteure, Synchronisationsprimitive und Implementierungen der Steuerungsebene. Der neueste `async-native.md` zeichnet auch die erste Ausführungsaufteilung pro Kern auf: `spawn_on` kann Aufgaben an echte Arbeitsthreads senden, Ergebnisse veröffentlichen und JoinHandle aktivieren.

Dies bedeutet immer noch nicht, dass die universelle Multi-Core-Ausführung abgeschlossen ist. Task-Stealing-Planung, vollständiger Cross-Core-Kanal/Akteur, einheitliches Recycling, Ereignisreaktion und vollständige Fehlermatrix sind noch im Aufbau; `spawn_on` kann nicht angegeben werden, da alle kernübergreifenden Funktionen bereit sind.

Als nächstes [Erfahren Sie mehr über erweiterte Typen](/docs/intermediate/data-types).
