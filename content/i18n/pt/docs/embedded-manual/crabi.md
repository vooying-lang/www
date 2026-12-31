---
subtitle: Manual incorporado · crABI
---

# crABI

crABI, montagem em linha, ponteiros brutos e recursos relacionados à GPU fornecem interfaces de baixo nível, mas não são rotas de fuga ilimitadas. Intérpretes, back-ends nativos e dispositivos reais têm escopos de suporte diferentes.

> Conteúdo baseado em: `docs/grammar/compiler/ffi-*.md`, `docs/inline-asm.md`, `docs/embedded.md` e `docs/capability-matrix.md`.


`crabi` marca funções, grupos de declaração e estruturas que ultrapassam os limites C, e `extern "C"` é o alias equivalente.

```vy
crabi mod libc {
    fn abs(x: i64) -> i64;
}

crabi fn answer() -> i64 { 42 }
```

`crabi mod` é usado para importar declarações, `crabi fn` pode importar ou exportar e `crabi struct` usa layout compatível com C. O interpretador não suporta chamadas transfronteiriças, portanto, caminhos de compilação como `vyc asm` ou `vyc exe` devem ser usados.
