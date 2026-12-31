---
subtitle: Manual incorporado · Convenções de chamada e links
---

# Convenções de chamada e links

A ABI atual é baseada na convenção de chamada x86-64. Os parâmetros inteiros e de ponto flutuante usam registros correspondentes, respectivamente, e os agregados que excedem a cota de registros ou não atendem à classificação de registros são empilhados.

O ELF autoproduzido pode gerar informações de link dinâmico para importação e exportar `crabi fn` para entrar na tabela de símbolos dinâmicos. Ainda existem limites claros para trampolins de retorno de chamada, referências parciais de funções importadas, ponto flutuante variável e mais formas de vinculação.
