---
subtitle: Versionsleitfaden · Derivate
---

# abgeleitet

`#[derive(Clone)]` und die entsprechenden Funktionen der Copy-Familie werden durch Feldsynthese implementiert, und handgeschriebene Impl haben immer Vorrang. Generische Parameter erhalten die erforderlichen Einschränkungen, und ob die Instanz die Kopieranforderungen erfüllt, wird rekursiv durch die spezifischen tatsächlichen Parameter bestimmt.

Verbote wie `#[derive(!Clone)]` werden verwendet, um die Synthese explizit zu verhindern. Das Ableitungsprotokoll verfügt über Ziel-, Feld- und reservierte Namensprüfungen, und kein Name kann als ableitbar betrachtet werden.
