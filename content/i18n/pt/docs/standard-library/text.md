---
subtitle: Biblioteca Padrão · Texto e Strings
---

# Texto e strings

`str` representa uma visualização de texto imutável e `String` é usado em cenários onde o texto precisa ser construído ou modificado passo a passo. `String::new()` cria uma string vazia, `push_str` acrescenta texto e `len()` retorna o número de bytes.

Ao processar a entrada do usuário, o conteúdo do arquivo ou os dados da rede, você deve estar ciente de que o comprimento do texto é medido em bytes e não é equivalente ao número de caracteres.
