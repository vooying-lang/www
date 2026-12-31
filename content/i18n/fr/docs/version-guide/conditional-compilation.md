---
subtitle: Guide de publication · Compilation conditionnelle
---

# compilation conditionnelle

```vy
#[cfg(debug)]
fn debug_hook() { }

#[cfg(all(unix, not(feature = "gui")))]
fn headless() { }
```

Les prédicats prennent en charge les clés nues, `key = "value"`, `all`, `any`, `not` et les constantes booléennes. Plusieurs `#[cfg]` en parallèle sont traités comme des conjonctions.

Les clés cfg inconnues donnent un avertissement et sont traitées comme non définies ; les noms de propriétés inconnus sont une erreur. Les éléments désactivés seront supprimés avant l'expansion de la macro pour éviter les E/S inutiles au moment de la compilation causées par les macros désactivées et `embed_file`.
