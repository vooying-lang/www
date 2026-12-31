---
subtitle: Manual de Idiomas · Primeiro Programa
---

# primeiro programa

Este guia é destinado a leitores que são novos no vylang. Você só precisa preparar um arquivo `.vy` para escrever, executar e compreender seu primeiro programa.


Novo `hello.vy`:

```vy
fn main() {
    println("Hello, vylang!");
}
```

`fn` declara uma função, `main` é o ponto de entrada do programa e `println` envia uma linha de texto para o terminal. Execute o seguinte comando:

```bash
vyc run hello.vy
```

Quando precisar gerar programas nativos, use:

```bash
vyc exe hello.vy
```
