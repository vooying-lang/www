---
subtitle: Comptime, Reflexion und deklarative Makros
intro: Auswertung, Typreflexion, Makroerweiterung und kontrollierte Eingabe erfolgen zur Kompilierungszeit.
points:
  - Comptime-Auswertung
  - Deklaration und semantische Reflexion
  - Deklarative Makros und Ableitungen
---

# Kompilierzeit und Makros

Berechnungen zur Kompilierungszeit überlassen deterministische Arbeit der Build-Phase. vylang verwendet den Interpreter für die Ausführung zur Kompilierzeit wieder und bietet konstante Generika, Reflektion, deklarative Makros und kontrollierten Dateizugriff zur Kompilierzeit.

> Inhalt basierend auf: `docs/grammar/lang/compile-comptime.md`, `compile-macros.md`, `docs/comptime-plan.md` und `docs/macros.md`.

## Comptime-Blöcke und -Ausdrücke

```vy
fn fib(n: i64) -> i64 {
    if n < 2 { n } else { fib(n - 1) + fib(n - 2) }
}

let answer = comptime { fib(10) };
```

`comptime { ... }` wird zur Kompilierzeit ausgewertet und das Ergebnis auf eine Konstante gefaltet. Positionen, die einen Wert zur Kompilierzeit erfordern, akzeptieren auch einzelne Ausdrücke wie `comptime fib(10)`.

Laufzeitnamen, fehlgeschlagene Behauptungen, aggregierte Ergebnisse, die nicht gefaltet werden können, und überschrittenes Evaluierungsbudget können explizite Kompilierungsfehler verursachen. Die Standardanzahl der Auswertungsschritte hat eine Obergrenze, um zu verhindern, dass Endlosschleifen oder exponentielle Erweiterungen den Compiler blockieren.

## Const-Bewertungsmodell

Eingeschränkte konstante Ausdrücke verwenden den Mini-Evaluator und Comptime-Blöcke verwenden den vollständigen Interpreter, wobei beide eine globale Konstantenwerttabelle gemeinsam nutzen.

Ganzzahlen zur Kompilierungszeit werden mithilfe unendlicher Felder berechnet und nur dann eingegrenzt, wenn sie an den deklarierten Typ gebunden sind. Wenn das Zieltyp-Darstellungsfeld überschritten wird, wird ein Fehler gemeldet, anstatt stillschweigend umzugehen. Eingaben wie `embed_file` werden in den Abhängigkeitsfingerabdruck eingegeben, um sicherzustellen, dass Inhaltsänderungen den Cache ungültig machen.

## Spiegelung

| API | verwenden |
|---|---|
| `typeInfo(T)` | Typtypen, Namen, Felder, Varianten und verfügbare Layoutinformationen |
| `fieldsOf(T)` | Feldnamen und -typen strukturieren |
| `variantsOf(T)` | Aufzählungsvarianten |
| `semanticTypeInfo(T)` | Semantische Informationen wie Impl, Methoden und Effekte nach der Typprüfung |

Deklaration und Layoutreflexion werden in Comptime verwendet; Die semantische Reflexion verfügt über ein unabhängiges Stufentor, und frühe Quellcodeinformationen können nicht verwendet werden, um vorzutäuschen, dass es sich um typgeprüfte semantische Fakten handelt.

## deklaratives Makro

`macro` ist ab Sprachversion 0.8 aktiviert:

```text
macro name {
    (matcher) => { transcriber }
}
```

Rufen Sie mit `name!(...)`, `name![...]` oder `name!{...}` auf. Unterstützt Fragmente wie Ausdrücke, Typen, Muster, Anweisungen, Bezeichner, Literale, Blöcke, Pfade, Sichtbarkeit, Token-Bäume und Elemente.

Die Makroerweiterung wird nach der Modulsynthese und vor dem Comptime-Fold durchgeführt, wobei die Anzahl der Erweiterungsrunden nach oben begrenzt ist. Vom Transkriptor erstellte allgemeine Bindungen werden an verschiedenen Standorten umbenannt, wodurch das Risiko einer versehentlichen Erfassung verringert wird.

## Prozedurale Makros und Ableitung

`comptime fn` kann `syntax::Node` für fn-ähnliche prozedurale Makros verarbeiten. `#[derive(T)]` sucht gemäß Konvention nach `derive_T`, die semantische Ableitung erweitert und überprüft die generierten Elemente nach der Typprüfung erneut.

Attributmakros, Modusbits, das vollständige SyntaxContext-Hygienemodell und der Unwind-Cache sind immer noch klar abgegrenzt, und die Designoberfläche kann nicht alle als aktuelle Funktionen angesehen werden.

Nächstes Kapitel, [Algebraische Effekte verstehen](/docs/advanced/effects).
