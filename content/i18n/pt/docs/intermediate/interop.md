---
subtitle: crABI, montagem em linha, ponteiros brutos e GPUs
intro: Entenda os limites de segurança explícitos em torno dos limites C, interfaces nativas e recursos subjacentes.
points:
  - tipos crABI e C
  - Montagem inline e ponteiros brutos
  - GPU e limites de capacidade básica
---

# FFI e capacidades subjacentes

crABI, montagem em linha, ponteiros brutos e recursos relacionados à GPU fornecem interfaces de baixo nível, mas não são rotas de fuga ilimitadas. Intérpretes, back-ends nativos e dispositivos reais têm escopos de suporte diferentes.

> Conteúdo baseado em: `docs/grammar/compiler/ffi-*.md`, `docs/inline-asm.md`, `docs/embedded.md` e `docs/capability-matrix.md`.

## crABI

`crabi` marca funções, grupos de declaração e estruturas que ultrapassam os limites C, e `extern "C"` é o alias equivalente.

```vy
crabi mod libc {
    fn abs(x: i64) -> i64;
}

crabi fn answer() -> i64 { 42 }
```

`crabi mod` é usado para importar declarações, `crabi fn` pode importar ou exportar e `crabi struct` usa layout compatível com C. O interpretador não suporta chamadas transfronteiriças, portanto, caminhos de compilação como `vyc asm` ou `vyc exe` devem ser usados.

## Tipos transfronteiriços

| Pode entrar no crABI | Não é possível entrar diretamente |
|---|---|
| Inteiro de largura fixa, `usize`, `isize` | `str`、`String` |
| `f32`、`f64`、`bool` | `char`, enumeração, tupla |
| `*mut T`、`*const T` | Matrizes, fatias, referências, genéricos |
| `crabi struct` recursivamente representável | Agregados não representáveis em C e valores específicos de vy |

O texto precisa ser expresso como um ponteiro e um comprimento explícito, e o layout da string heap de vylang não pode ser tratado como uma string C terminada em NUL.

## Convenções de chamada e links

A ABI atual é baseada na convenção de chamada x86-64. Os parâmetros inteiros e de ponto flutuante usam registros correspondentes, respectivamente, e os agregados que excedem a cota de registros ou não atendem à classificação de registros são empilhados.

O ELF autoproduzido pode gerar informações de link dinâmico para importação e exportar `crabi fn` para entrar na tabela de símbolos dinâmicos. Ainda existem limites claros para trampolins de retorno de chamada, referências parciais de funções importadas, ponto flutuante variável e mais formas de vinculação.

## montagem em linha

O assembly embutido usa apenas o caminho de compilação nativo e o intérprete o rejeitará explicitamente. Para dialetos selecionados `#[asm_syntax(intel)]` e `#[asm_syntax(att)]`, registros de destino, restrições e operações de memória devem aderir à ABI correspondente e aos limites de segurança.

A capacidade de montagem inline não significa que todas as instruções, todos os alvos e todos os domínios de execução sejam suportados. O formulário específico está sujeito a `docs/inline-asm.md` e testes.

## Indicadores brutos e limites inseguros

Desreferências de ponteiro bruto, operações externas parciais, `unchecked`, verificação de limites e wraparound de overflow estão entre os limites subjacentes que precisam ser selecionados explicitamente.

O código seguro não pode contar com essas saídas de escape para ocultar problemas de propriedade, alias ou ciclo de vida. Os formulários não implementados devem ser rejeitados ruidosamente, em vez de reverterem automaticamente para um comportamento indefinido.

## GPU e incorporado

`#[gpu]` marca o kernel. O simulador de CPU, a verificação da estrutura `spirv-val` e a execução real do dispositivo GPU são três estados diferentes e não podem substituir um ao outro.

A porta de capacidade bare/no_std apenas comprova o subconjunto de idiomas e o orçamento estático correspondentes e não significa que todos os caminhos de inicialização bare metal, links e dispositivos reais foram concluídos. A matriz de capacidade alvo deve ser verificada antes do uso.

Volte ao [Guia de idiomas intermediário](/docs/intermediate/linguagem) ou acesse a [Biblioteca de exemplos](/examples) para continuar praticando.
