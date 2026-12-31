---
subtitle: Eigentum, Kreditaufnahme und Recycling auf dritter Ebene
intro: Eigentum, Kreditprüfung und lebenslange Schlussfolgerung bilden zusammen die Grundlage der Speichersicherheit.
points:
  - Einheitliches Referenzmodell
  - Vorzeitige Veröffentlichung und Recycling auf dritter Ebene
  - Rc, Arc und Arena
---

# Speicherverwaltung

Die Speichersicherheit von vylang wird durch eine Kombination aus Besitz, Verschiebungssemantik, Ausleihprüfungen, Regionsinferenz und expliziten Laufzeitprüfungen gewährleistet. Recyclingstrategien können für jedes Szenario einzeln ausgewählt werden, statische Sicherheitsdisziplinen sind jedoch immer konsistent.

> Inhaltliche Basis: `docs/grammar.md` §11, §26, §27, `docs/memory-safety-plan.md` und `docs/capability-matrix.md`. v2.1 in `docs/gc-tiers.md` gehört zum Zieldesign und wird in diesem Kapitel nicht mit dem aktuellen Verhalten vermischt.

## Eigentum, Verschieben und Kopieren

Nichtskalare Werte werden standardmäßig verschoben. Nachdem das Eigentum übertragen wurde, kann die ursprüngliche Bindung nicht weiter verwendet werden, wodurch eine wiederholte Freigabe und ein hängender Zugriff von der Quelle vermieden werden.

`mut` autorisiert nur die aktuelle Bindungsänderung und ändert nicht die Verschiebungsregeln. Wenn unabhängige Werte erforderlich sind, wird das Kopierverhalten durch den Typ `clone()` definiert; `Rc<T>.clone()` klont das gemeinsame Handle, nicht die Deep-Copy-Nutzlast.

Die Vernichtung gewöhnlicher Werte richtet sich nach dem letzten Verwendungszweck. Mithilfe der Datenflussanalyse ermittelt der Compiler, wo ein Wert nicht mehr verwendet wird, und plant seine Freigabe entsprechend.

## Ausleihen und einheitliche Referenzmodelle

`&T` drückt die schreibgeschützte Ausleihe aus, und `&mut T` drückt die variable Ausleihe aus. Bei der Ausleihprüfung werden die Referenzquelle und der gültige Bereich im Kontrollfluss analysiert, um sicherzustellen, dass die ausgeliehene Beziehung immer sicher ist.

Der meiste Code beruht auf Inferenz, um zu funktionieren. Wenn eine Referenz in eine Struktur eintritt, führt der Compiler automatisch eine Bereichsprüfung durch Typklassifizierung ein, ohne dass der Benutzer einen weiteren Funktionsschalter aktivieren muss; Nur wenn die Schlussfolgerung nicht eindeutig ist, ist eine minimale explizite Regionsanmerkung erforderlich.

## Drei aktuelle Recyclingstufen

| Gang | Aktuelle Arbeitsweise | Anwendbare Szenarien |
|---|---|---|
| `auto` | Zuweisungen, deren frühzeitige Freigabe nachweislich sicher ist, werden am letzten Verwendungspunkt freigegeben, der Rest wird durch die Garbage Collection eingesammelt. | Standardmäßiger sorgenfreier Modus |
| `explicit` | Gewöhnliche Werte werden am letzten Verwendungspunkt freigegeben, und der GC-Heap trägt gemeinsam genutzte Daten wie Rc/Arc- und Gc-Familien. | Achten Sie darauf, der Freigabe und dem gemeinsamen Ausdruck gleichermaßen Aufmerksamkeit zu schenken |
| `off` | Schalten Sie die Collector- und globalen GC-Dienste aus, geben Sie normale Werte so früh wie möglich frei und verwenden Sie freien Speicher wieder | Deterministisches Ressourcenverhalten im Vergleich zu No-GC |

Auswahl über Kompilierungsparameter:

```bash
vyc exe --gc=auto app.vy
vyc exe --gc=explicit app.vy
vyc exe --gc=off app.vy
```

Der dritte Gang teilt Eigentums- und Kreditdisziplin. Die `off`-Datei lehnt die Gc-Typfamilie ausdrücklich ab; Die explizite Sharing-Semantik von Rc/Arc/Weak ist nicht dasselbe Konzept wie die Gc-Familie.

## Null-Sicherheits- und Fehlerausdruck

`Option<T>` wird verwendet, wenn der Wert möglicherweise fehlt, und `Result` wird verwendet, wenn der Vorgang möglicherweise fehlschlägt. Risiken wie Indizes, leere Pops, Überläufe usw. werden durch statische Prüfungen oder deterministische Laufzeitfehler behandelt und stellen sich nicht als undefiniertes Verhalten dar.

```vy
match values.first() {
    Some(value) => println(value),
    None => println("empty"),
}
```

## Explizites Teilen mit Arena

- `Rc<T>` wird für die gemeinsame Nutzung von Single-Thread- oder Single-Execution-Domänen verwendet.
- `Arc<T>` wird für die Thread-übergreifende Freigabe verwendet, die Sende-/Synchronisierungsbeschränkungen erfüllt.
- Geteilter Besitz sorgt nicht automatisch für gemeinsame Veränderbarkeit, Änderungen erfordern dennoch explizite interne Veränderbarkeits- oder Synchronisierungsprotokolle.
- Arena wird für Zonenzuteilungen mit einheitlichem Lebenszyklus verwendet und verhindert durch Escape-Checks, dass Werte innerhalb der Zone sichere Grenzen überschreiten.

## So bestätigen Sie die aktuellen Fähigkeiten

Die Abdeckung der Speicherkapazitäten variiert je nach Ausführungsdomäne. `docs/capability-matrix.md` zeichnet die Testnachweise von Check, Interpreter, Text-Backend, selbst erstelltem ELF, Bare bzw. Hosting auf; Der Zielstatus in der Roadmap kann nicht direkt als aktuelle Unterstützung angesehen werden.

Als nächstes [Verstehen Sie das Parallelitätsmodell und seine aktuellen Ausführungsgrenzen](/docs/intermediate/concurrency).
