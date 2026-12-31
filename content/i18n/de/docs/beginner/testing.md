---
subtitle: Unit-Tests, Differenzierung und Fähigkeitsmatrix
intro: "Verwenden Sie das Verifizierungsprogramm #[test], um den Unterstützungsbereich der Ausführungsdomäne anhand von Differential- und Fähigkeitsmatrizen zu bestätigen."
points:
  - vyc-Testeinheitstest
  - Duale Backends und paralleles Differential
  - Capability Matrix Evidence Kaliber
---

# Testen und Validieren

vylang bietet sowohl sprachinternes Unit-Testen als auch differenzielle Compiler-Verifizierung. Ersteres wird verwendet, um das Programmverhalten zu überprüfen, und letzteres wird verwendet, um zu bestätigen, dass der Interpreter, das Text-Backend und das selbst erstellte ELF dieselbe Semantik mit unterschiedlichen Ausführungsdomänen beibehalten.

> Inhalt basierend auf: `docs/grammar/lang/testing.md`, `docs/verification.md`, `docs/capability-matrix.md` und `docs/test-doc-plan.md`.

## Schreiben Sie Unit-Tests

```vy
fn add(a: i64, b: i64) -> i64 { a + b }

#[test]
fn adds() {
    assert_eq(add(1, 2), 3);
}

#[test(expect_panic = "out of bounds")]
fn rejects_invalid_index() {
    let values = [1];
    let _ = values[5];
}
```

Die Testfunktion muss eine parameterlose, nicht generische, nicht asynchrone/akteurfreie Funktion sein, die `()` oder `Result<(), str>` zurückgibt. Die Rückgabe von `Err` gilt als Fehler.

`#[ignore]` kann Tests überspringen und Gründe anhängen. Eigenschaften können nicht versehentlich am Speicherort der Paketstammeigenschaften platziert werden. Testdateien schreiben normalerweise zuerst Hilfsfunktionen oder andere gewöhnliche Elemente.

## Führen Sie Tests durch

```bash
vyc test math.vy
vyc test math.vy --filter=adds
vyc test math.vy --exact
vyc test math.vy --list
vyc test math.vy --nocapture
```

Im Testmodus werden keine Anweisungen der obersten Ebene oder `main` ausgeführt, sondern nur Elemente und Konstanten registriert und dann die Testfunktionen einzeln aufgerufen. Jeder Test verfügt über eine unabhängige Umgebung und wird standardmäßig seriell ausgeführt.

Bei bestandenen Tests wird stdout standardmäßig verworfen; Bei fehlgeschlagenen Tests wird die Ausgabe angehängt. `--nocapture` behält alle Ausgaben.

Derzeit verwendet `vyc test` den Interpreter als Basis für die Ausführungssemantik. Die native Testausführung `#[bench]` und `#[stress]` erfolgt im nachfolgenden Umfang.

## Gemeinsame Produkte und Testcode

`vyc run`, `exe`, `asm` und `build` entfernen Testfunktionen, um zu verhindern, dass Testcode normale Produkte kontaminiert. Untersuchungsansichten wie `parse`, `check`, `hir` und `lir` enthalten weiterhin entsprechende Informationen, um die Diagnose zu erleichtern.

## Compiler-Differenzüberprüfung

| Bemaßungen validieren | Zweck |
|---|---|
| Dolmetscher ↔ Muttersprachler | Bestätigen Sie, dass die Ausführungssemantik konsistent ist |
| Text-Backend ↔ Selbstgemachtes ELF | Stellen Sie sicher, dass sich die Dual-Backend-Produkte konsistent verhalten |
| seriell ↔ parallel | Durch die Bestätigungseinplanung wird das deterministische Produkt nicht verändert |
| Kalter Cache ↔ Heißer Cache | Bestätigen Sie, dass die Cache-Wiederherstellung die Diagnose und Produktion nicht verändert |
| Positive und negative Klemmen | Gleichzeitige Prüfung des rechtlichen Verfahrens und klare Ablehnung |

„Test bestanden“ beweist nur die tatsächlich abgedeckten Szenarien und kann nicht automatisch zu einem vollständigen formalen Nachweis oder einer ungetesteten Fähigkeitszusage hochgestuft werden.

## Kompetenzmatrix

`docs/capability-matrix.md` zeichnet den Supportstatus durch statische Prüfung, interpretierte Ausführung, Text-Backend, selbst entwickeltes ELF, SPIR-V, Bare Metal, Zuordnungsfähigkeit und Hostumgebung auf.

Wenn Sie Dokumentation lesen oder ein Programm schreiben, sollten Sie auch die Sprachversion, die Ausführungsdomäne und den Testnachweis bestätigen. Soll-Zustände in Planungsunterlagen ersetzen nicht bestehende Fähigkeiten.

Nächstes Kapitel, [Konsultieren Sie den Kompilierungsfehlerindex](/docs/beginner/errors) oder kehren Sie zum [Sprachführer für Anfänger](/docs/beginner/Language) zurück.
