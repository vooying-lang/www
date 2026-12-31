---
subtitle: Manual incorporado · Ponteiros brutos e limites inseguros
---

# Indicadores brutos e limites inseguros

Desreferências de ponteiro bruto, operações externas parciais, `unchecked`, verificação de limites e wraparound de overflow estão entre os limites subjacentes que precisam ser selecionados explicitamente.

O código seguro não pode contar com essas saídas de escape para ocultar problemas de propriedade, alias ou ciclo de vida. Os formulários não implementados devem ser rejeitados ruidosamente, em vez de reverterem automaticamente para um comportamento indefinido.
