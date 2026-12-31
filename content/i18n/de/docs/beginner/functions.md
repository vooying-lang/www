---
subtitle: Parameter, variable Parameter, nachgestellte Lambdas und aufrufbare Werte
intro: Standardparameter, benannte Argumente, Array-Varargs, nachgestellte Lambdas und einheitliche aufrufbare Modelle.
points:
  - Standardparameter und benannte Argumente
  - Variable Beteiligung am nachgestellten Lambda
  - Abschlusserfassung und Funktionswerte
---

# Funktionen und Verschlüsse

Funktionen unterstützen Standardargumente, benannte Argumente, variable Argumente und nachgestellte Lambdas. Abschlüsse und Funktionswerte werden von einem einheitlichen aufrufbaren Modell getragen, und die Aufrufkomfortfunktionen werden schließlich normalisiert, um normale Aufrufe zu löschen.

> Inhalt basierend auf: `docs/grammar/lang/functions-parameters.md`, `functions-callable-model.md` und `docs/callable-implementation.md`.

## Standardparameter

Standardparameter müssen am Ende fortlaufend sein:

```vy
fn Button(label: str, width: i64 = 0) -> View
Button("确认")
Button("确认", 100)
```

Standardausdrücke werden bei jedem Aufruf neu ausgewertet und nicht nur einmal, wenn die Funktion definiert wird. Nicht übereinstimmende Parametertypen und fehlende erforderliche Parameter werden diagnostiziert.

## benannte Argumente

Die benannten Aktualparameter verwenden `名称 = 值` und die Positionsparameter sind weiterhin von links belegt:

```vy
rect(1, 2, w = 3)
rect(x = 1, y = 2, w = 3)
```

Explizite Argumente werden immer in der Reihenfolge ausgewertet, in der der Quellcode geschrieben wurde, und dann anhand der Signatur neu angeordnet. Unbekannte Namen, doppelte Abdeckung und fehlende Parameter werden abgelehnt.

Freie Funktionen, generische Funktionen, geerbte/Merkmalsmethoden und externe Deklarationen unterstützen benannte Argumente; Lokale Funktionswerte und Abschlussaufrufe tragen keine Parameternamen und unterstützen diese Funktion daher nicht.

## Array, das variable Parameter entzuckert

```vy
fn Row(...children: View) -> View
Row(a, b, c)
Row()
```

`children` auf der Definitionsseite ist ein gewöhnliches `[View]`-Array, und redundante tatsächliche Parameter auf der aufrufenden Seite werden in Arrays gepackt. Variablenparameter müssen am Ende stehen und dürfen keinen Standardwert haben. extern verwendet diese entzuckerte Form nicht.

Der Funktionswerttyp behält nur die feste `fn([T])`-Form bei und wird nicht automatisch erneut gepackt, wenn er über den Funktionswert aufgerufen wird.

## nachgestelltes Lambda

```vy
Button("确认") { submit(); }
Button("确认") { |ev: Ev| handle(ev) }
```

Der nachgestellte Abschluss wird dem letzten Parameter zugeordnet. Blöcke, die nicht mit `|` beginnen, werden als Null-Parameter-Abschlüsse behandelt; Abschlüsse mit Parametern erfordern eine explizite Parametertypanmerkung im nativen Kompilierungspfad.

Der Parser unterdrückt nachfolgende Lambdas am Kopf von `if`, `while`, `for`, `match` und `with`, um zu vermeiden, dass der Kontrollflusskörper mit einem Abschluss verwechselt wird.

## Schließungen und Erfassungen

Abschlüsse können die Umgebung erfassen und Funktionswerte und Abschlüsse können an Aufrufen höherer Ordnung teilnehmen. Das einheitliche Callable-Modell umfasst außerdem:

- Erfassen Sie Layout und Eigentum.
- Benutzer `call`-Protokoll und ExactlyOnce.
- Stufenweise Unterstützung für den Besitz/geliehenen `dyn fn`.
- Wirkungslinien und statische Spezialisierungen aufrufbarer Objekte.
- Futures `call` ist von `poll` getrennt.

Der Interpreter, das Text-Backend und die selbst entwickelte ELF-Abdeckung dieser Funktionen sind nicht vollständig konsistent. Insbesondere einige native Dyn-FN-Pfade werden immer noch lautstark abgelehnt und sollten in Verbindung mit `docs/capability-matrix.md` beurteilt werden.

Nächstes Kapitel, [Grundlegendes zum Ausführen, Prüfen und Erstellen von Projekten](/docs/beginner/tooling).
