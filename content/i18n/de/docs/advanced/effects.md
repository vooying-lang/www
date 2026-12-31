---
subtitle: Machen Sie Nebenwirkungen durch Schnittstellen sichtbar
intro: Die Wirkungslinie beschreibt die Funktionsfähigkeit, der Handler erklärt die Operation und die einmalige Fortsetzung setzt die Berechnung fort.
points:
  - Effektlinien und Handler
  - Einmalige lineare Verlängerung
  - v6-Vorschau-Zugriffskontrolle
---

# algebraischer Effekt

Algebraische Effekte trennen „was berechnet wird“ und „wie die Nebenwirkungen erklärt werden“. Effektzeilen beschreiben Funktionsfähigkeiten, Handler verarbeiten Vorgänge innerhalb des lexikalischen Bereichs und einmalige Fortsetzungen nehmen erfasste Berechnungen wieder auf.

> Inhalt basierend auf: `docs/effects.md`, `docs/grammar/lang/effect-handlers.md` und `docs/langver.md`. Effekthandler verwenden Version 6, um eine Vorschau der Zugriffskontrolle anzuzeigen, und die Standardsprachversion wird aufgrund der Implementierung nicht automatisch verschoben.

## Ein vollständiges Staatsbeispiel

```vy
effect State<S> {
    fn get() -> S;
    fn set(value: S);
}

handler LocalState(initial: i64) for State<i64> {
    let mut current = initial;

    get() => resume(current)
    set(value) => {
        current = value;
        resume(())
    }
}

fn answer() -> i64 with {State<i64>} {
    perform State::<i64>::set(42);
    perform State::<i64>::get()
}

fn main() {
    with LocalState(0) {
        println(answer());
    }
}
```

`perform` ist ein expliziter Kontrollübertragungspunkt, der den neuesten Handler-Verarbeitungsvorgang dynamisch verarbeitet. `with LocalState(0)` installiert den Handler und die Parameter und der private Status des Handlers werden bei jeder Aktivierung unabhängig voneinander initialisiert.

## Effektzeilen und Funktionsschnittstellen

Funktionen können Effektzeilen nach dem Rückgabetyp schreiben, wodurch die Nebenwirkungen Teil des Schnittstellenvertrags werden. Effektzeilen sind ungeordnet und idempotent, und generische Instanzen sind unterschiedliche Effekte. Beispielsweise können `State<i64>` und `State<str>` nicht gemischt werden.

Eine leere Effektzeile `{}` bedeutet nur, dass es keine algebraischen Effekte gibt, die vylang verfolgen kann, bedeutet aber nicht, dass sie mathematisch rein ist, keine Paniken aufweist, keine Zuordnungen aufweist oder beliebig gelöscht werden kann.

## Handler-Formular

| bilden | Verhalten | Anwendbare Szenarien |
|---|---|---|
| deep | Installieren Sie den Handler neu, wenn sich die Wiederherstellung verzögert | Nachfolgende Operationen werden weiterhin vom selben Prozessor interpretiert |
| shallow | Installieren Sie den Handler während der Wiederherstellung nicht neu | Verarbeiten Sie nur die aktuelle Stufe und geben Sie sie später an die äußere Ebene zurück. |
| partial | Nicht gedeckte Vorgänge werden nach außen weitergeleitet | Kombinieren Sie mehrere Bearbeiter mit unterschiedlichen Zuständigkeiten |

Nicht-partielle Handler müssen alle Vorgänge abdecken. `return` wird nur ausgeführt, wenn der Hauptteil normal abgeschlossen wird; `forward` leitet den gleichen Vorgang mit dem ursprünglichen Parameter-Snapshot an die äußere Schicht weiter, um eine wiederholte Auswertung zu vermeiden.

## Einmalige Verlängerung

`resume(v)` stellt die aktuelle Erneuerung wieder her und `resume(k, v)` stellt die explizite Erneuerung wieder her. Verlängerung nur verschieben, nicht klonbar, Benutzerebene `!Send`, höchstens einmal wiederhergestellt.

Verlängerungen können sich nicht über Aufgaben, crABIs oder entsprechende Handler-Aktivierungszeiträume erstrecken. Die erfasste Berechnung wird zerstört und ihr Drop-Pfad wird ausgeführt, wenn sie nicht wiederhergestellt wird; Multi-Shot, Serialisierung und Aktivierung von Extra-Perioden-Escapes sind nicht Teil des aktuellen Designs.

## Kompilieren und ausführen

Der Compiler wählt basierend auf dem Kontrollfluss:

- direkt: ein reiner Körper oder ein Pfad, der direkt zurückgegeben werden kann.
- Trampolin: Kontinuierliche Schwanzwiederherstellung und transparente Weiterleitung.
- Universelle Erfassung: Nicht-Tail-Wiederherstellung, temporär oder dynamisch unbekannt, unter Verwendung stapelloser Fortsetzungsrahmen.

Der universelle Erfassungspfad ist ein todsicherer Garant für dauerhafte Korrektheit. Der Interpreter, das selbst erstellte ELF und das Textassembly-Backend verwenden dieselben Ausführungsregeln.

Comptime erlaubt nur geschlossene reine Effekte und eingeschränkte `Fs::read(path)`; Asynchrone, Netzwerk-, Prozess-, Takt-, nicht gesetzte, zufällige und andere Dateischreibvorgänge werden standardmäßig abgelehnt.

Nächstes Kapitel, [Grundlegendes zur Compiler-Architektur](/docs/advanced/architecture), oder erkunden Sie weiter die [Beispielbibliothek](/examples).
