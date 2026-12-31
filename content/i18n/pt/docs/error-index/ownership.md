---
subtitle: Tabela de índice de erros de compilação · Propriedade e empréstimo
---

# Propriedade e empréstimo

A associação original não pode continuar a ser usada após o valor ser movido; o empréstimo somente leitura e o empréstimo variável não podem entrar em conflito. Ao encontrar erros relacionados, você pode:

- Encurtar o escopo do empréstimo.
- Ajuste onde o movimento ocorre.
- Clone explicitamente quando valores independentes são necessários.
- Reorganize a ordem de acesso aos dados.

`mut` permite apenas modificações de ligação e não ignora regras de movimentação ou empréstimo.
