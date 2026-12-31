---
subtitle: Guia de versões · Derivados
---

# derivado

`#[derive(Clone)]` e os recursos correspondentes da família Copy são implementados por síntese de campo, e impl manuscrito sempre tem precedência. Os parâmetros genéricos obterão as restrições necessárias e se a instância satisfaz a cópia é determinado recursivamente pelos parâmetros reais específicos.

Banimentos como `#[derive(!Clone)]` são usados para impedir explicitamente a síntese. O protocolo de derivação possui verificações de destino, campo e nome reservado, e qualquer nome não pode ser considerado derivável.
