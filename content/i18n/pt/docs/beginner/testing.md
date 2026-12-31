---
subtitle: Matriz de Testes Unitários, Diferenciação e Capacidade
intro: "Use o programa de verificação #[test] para confirmar a faixa de suporte do domínio de execução por meio de matrizes diferenciais e de capacidade."
points:
  - Teste de unidade de teste vyc
  - Backends duplos e diferencial paralelo
  - Calibre de evidência da matriz de capacidade
---

# Teste e Validação

vylang fornece testes de unidade intrínsecos à linguagem e verificação diferencial do compilador. O primeiro é usado para verificar o comportamento do programa, e o último é usado para confirmar se o intérprete, o backend de texto e o ELF autoproduzido mantêm a mesma semântica com diferentes domínios de execução.

> Conteúdo baseado em: `docs/grammar/lang/testing.md`, `docs/verification.md`, `docs/capability-matrix.md` e `docs/test-doc-plan.md`.

## Escreva testes unitários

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

A função de teste deve ser uma função sem parâmetros, não genérica e não assíncrona/sem ator que retorne `()` ou `Result<(), str>`. Retornar `Err` é considerado uma falha.

`#[ignore]` pode pular testes e anexar motivos. As propriedades não podem ser colocadas por engano no local da propriedade raiz do pacote. Os arquivos de teste geralmente escrevem primeiro funções auxiliares ou outros itens comuns.

## Execute testes

```bash
vyc test math.vy
vyc test math.vy --filter=adds
vyc test math.vy --exact
vyc test math.vy --list
vyc test math.vy --nocapture
```

O modo de teste não executa instruções de nível superior ou `main`, mas apenas registra itens e constantes e depois chama as funções de teste uma por uma. Cada teste possui um ambiente independente e é executado serialmente por padrão.

A aprovação nos testes descarta o stdout por padrão; testes com falha acrescentam saída. `--nocapture` retém todas as saídas.

Atualmente `vyc test` usa o interpretador como linha de base para a semântica de execução. A execução de teste nativo, `#[bench]` e `#[stress]` estão no escopo subsequente.

## Produtos comuns e código de teste

`vyc run`, `exe`, `asm` e `build` eliminarão as funções de teste para evitar que o código de teste contamine produtos comuns. Visualizações de exames como `parse`, `check`, `hir` e `lir` ainda retêm informações correspondentes para facilitar o diagnóstico.

## Verificação diferencial do compilador

| Validar dimensões | Propósito |
|---|---|
| intérprete ↔ nativo | Confirme se a semântica de execução é consistente |
| Back-end de texto ↔ ELF caseiro | Confirme se os produtos de back-end duplo se comportam de maneira consistente |
| serial ↔ paralelo | Agendamento de confirmação não altera o produto determinístico |
| cache frio ↔ cache quente | Confirme se a recuperação do cache não altera o diagnóstico e a produção |
| Grampos positivos e negativos | Verificação simultânea do processo legal e rejeição contundente |

"Teste aprovado" apenas comprova os cenários reais cobertos e não pode ser atualizado automaticamente para uma prova formal completa ou compromisso de capacidade não testado.

## matriz de competências

Os registros `docs/capability-matrix.md` suportam status por verificação estática, execução interpretada, back-end de texto, ELF local, SPIR-V, bare metal, capacidade de alocação e ambiente de host.

Ao ler a documentação ou escrever um programa, você também deve confirmar a versão do idioma, o domínio de execução e as evidências de teste. Os estados-alvo nos documentos de planejamento não substituem as capacidades atuais.

No próximo capítulo, [Consulte o Índice de erros de compilação](/docs/beginner/errors), ou retorne ao [Guia de linguagem para iniciantes](/docs/beginner/linguagem).
