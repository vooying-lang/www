---
subtitle: Standardbibliothek · Dateien und Fehlerbehandlung
---

# Dateien und Fehlerbehandlung

Dateifunktionen befinden sich im Modul `fs`. Beim Lesen und Schreiben wird `Result` zurückgegeben, und der Aufrufer muss Erfolg und Misserfolg explizit behandeln:

```vy
match fs::read("hello.txt") {
    Ok(text) => println(text),
    Err(error) => println(error),
}
```

Datei- und Systemschnittstellen hängen von der Hostumgebung ab. Wenn Sie auf Bare-Metal-Umgebungen oder andere eingeschränkte Umgebungen abzielen, sollten Sie zunächst prüfen, ob die entsprechenden Funktionen verfügbar sind.
