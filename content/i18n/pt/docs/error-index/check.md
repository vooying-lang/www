---
subtitle: Compilar tabela de índice de erros · Executar verificações estáticas
---

# Execute verificações estáticas

Erros de compilação são usados para apontar locais e regras no código-fonte que precisam ser corrigidas. Ao encontrar um erro, primeiro leia o código do erro, a localização do código-fonte e as instruções a seguir e, em seguida, comece a solucionar problemas a partir do primeiro erro.


Depois de modificar a execução do programa:

```bash
vyc check hello.vy
```

A verificação estática encontrará problemas com nomes, tipos, parâmetros, propriedade e limites de capacidade antes de executar o programa. Quando vários erros ocorrem em sucessão, os erros subsequentes podem ser causados pelo primeiro erro.
