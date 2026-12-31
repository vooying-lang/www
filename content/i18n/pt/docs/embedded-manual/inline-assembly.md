---
subtitle: Manual incorporado · Montagem em linha
---

# montagem em linha

O assembly embutido usa apenas o caminho de compilação nativo e o intérprete o rejeitará explicitamente. Para dialetos selecionados `#[asm_syntax(intel)]` e `#[asm_syntax(att)]`, registros de destino, restrições e operações de memória devem aderir à ABI correspondente e aos limites de segurança.

A capacidade de montagem inline não significa que todas as instruções, todos os alvos e todos os domínios de execução sejam suportados. O formulário específico está sujeito a `docs/inline-asm.md` e testes.
