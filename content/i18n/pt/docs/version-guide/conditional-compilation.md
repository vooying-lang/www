---
subtitle: Guia de lançamento · Compilação condicional
---

# compilação condicional

```vy
#[cfg(debug)]
fn debug_hook() { }

#[cfg(all(unix, not(feature = "gui")))]
fn headless() { }
```

Os predicados suportam chaves simples, `key = "value"`, `all`, `any`, `not` e constantes booleanas. Vários `#[cfg]`s em paralelo são tratados como conjunções.

Chaves cfg desconhecidas emitem um aviso e são tratadas como indefinidas; nomes de propriedades desconhecidos são um erro. Os itens desabilitados serão removidos antes da expansão da macro para evitar E/S desnecessária em tempo de compilação causada por macros desabilitadas e `embed_file`.
