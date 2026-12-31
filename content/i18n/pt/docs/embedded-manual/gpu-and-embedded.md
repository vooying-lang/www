---
subtitle: Manual incorporado · GPU e incorporado
---

# GPU e incorporado

`#[gpu]` marca o kernel. O simulador de CPU, a verificação da estrutura `spirv-val` e a execução real do dispositivo GPU são três estados diferentes e não podem substituir um ao outro.

A porta de capacidade bare/no_std apenas comprova o subconjunto de idiomas e o orçamento estático correspondentes e não significa que todos os caminhos de inicialização bare metal, links e dispositivos reais foram concluídos. A matriz de capacidade alvo deve ser verificada antes do uso.

Volte ao [Guia de idiomas intermediário](/docs/intermediate/linguagem) ou acesse a [Biblioteca de exemplos](/examples) para continuar praticando.
