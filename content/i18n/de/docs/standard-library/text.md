---
subtitle: Standardbibliothek · Text und Strings
---

# Text und Zeichenfolgen

`str` stellt eine unveränderliche Textansicht dar, und `String` wird in Szenarien verwendet, in denen Text Schritt für Schritt erstellt oder geändert werden muss. `String::new()` erstellt eine leere Zeichenfolge, `push_str` hängt Text an und `len()` gibt die Anzahl der Bytes zurück.

Bei der Verarbeitung von Benutzereingaben, Dateiinhalten oder Netzwerkdaten sollten Sie sich darüber im Klaren sein, dass die Textlänge in Bytes gemessen wird und nicht der Anzahl der Zeichen entspricht.
