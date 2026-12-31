---
subtitle: Rascunho do projeto experimental · Ainda não implementado
intro: Estude a forma de escrita do código-fonte selecionada pela configuração do projeto, mantendo a sintaxe padrão, a semântica exclusiva e zero sobrecarga adicional de tempo de execução.
points:
  - Palavras-chave, nomes de tipos e aliases de operadores
  - Declarações, Loops e Layout de Formulários Candidatos
  - Macros, pacotes cruzados e limites de diagnóstico
label: EXPERIMENTAL DRAFT
---

# Estilo de escrita configurável

> **Projeto de projeto experimental · Ainda não implementado. ** Este artigo organiza os recursos candidatos e os limites do design sem alterar a sintaxe vy atual ou o comportamento de compilação. As chaves de configuração, fragmentos de configuração e métodos de escrita alternativos neste artigo são exemplos de design e não serão aceitos pelo `vyc` atualmente.

## Visão geral dos recursos

A pesquisa sobre estilos de escrita configuráveis visa permitir que os projetos escolham uma forma de escrita do código-fonte que seja mais adequada para a equipe ou comunidade, sem alterar a semântica do programa. Ele apenas altera a expressão do código-fonte e não dá acesso a tipos, avaliação ou regras de tempo de execução de outras linguagens.

O rascunho contém seis categorias de capacidades candidatas:

- Ortografias adicionais para palavras-chave, nomes de tipos integrados e operadores existentes.
- Símbolos alternativos para posições específicas, como parâmetros, valores de retorno e corpos de função.
- Função de tipo de retorno prefixado e expressão de três estágios `for`.
- Blocos opcionais de ponto e vírgula e recuo.
- Restrições combinadas com macros, compilações de pacotes cruzados, diagnósticos e ferramentas de formatação.
- Diagnóstico claro de conflitos, ambigüidades e combinações não suportadas.

### princípios fundamentais

1. **Nenhuma alteração por padrão**: quando a configuração não está habilitada, palavras-chave, ponto-e-vírgula, chaves, macros, diagnósticos e código gerado existentes permanecem intactos.
2. **Métodos de escrita padrão estão sempre disponíveis**: A direção padrão apenas adiciona métodos de escrita, e o código-fonte existente, macros e ferramentas de geração de código sempre têm uma base gramatical comum.
3. **A semântica permanece única**: propriedade, verificação de empréstimo, tipos, overflows, convenções de chamada, fluxo de controle e ordem de avaliação não mudam com o estilo de escrita.
4. **Isolamento entre projetos**: A configuração afeta apenas o pacote atual, dependências e chamadores não são obrigatórios e interfaces públicas usam nomes padrão por padrão.
5. **Ambiguidades não devem ser resolvidas silenciosamente**: Duplicações, conflitos, múltiplas análises jurídicas e combinações não suportadas devem resultar em erros graves.
6. **Zero sobrecarga de tempo de execução**: diferenças de gravação são eliminadas em tempo de compilação e nenhuma pesquisa de tabela de tempo de execução, expedição sintática ou objetos auxiliares são introduzidos.

## Configurar modelo

### Configuração em nível de projeto

O rascunho considera apenas a configuração no pacote raiz `vy.toml`. A configuração é enviada com o código-fonte e todos os destinos do pacote compartilham o mesmo conjunto de regras; o pacote dependente não herda a configuração do chamador e o chamador não será forçado a alterar o método de escrita pelo pacote dependente.

A primeira versão não abre cobertura em nível de arquivo, nem lê vocabulários privados em diretórios de usuários. Isto evita prioridades pouco claras causadas pela fusão de múltiplas camadas de configurações e garante resultados consistentes para o mesmo projeto em máquinas diferentes.

A seguir está um exemplo conceitual completo, **usado apenas para ilustrar a estrutura do projeto**:

```toml
[syntax]
profile-version = 1
compatibility = "extend"

[syntax.aliases]
fn = ["func", "函数"]
i64 = ["long", "int64"]
"==" = "等于"

[syntax.roles]
parameter_type_separator = [":", "<-"]
fn_decl_return_separator = ["->", ":"]
function_body_open = ["{", "["]
function_body_close = ["}", "]"]

[syntax.forms]
function = ["standard", "prefix-return"]
for = ["standard", "three-clause"]

[syntax.layout]
optional_semicolons = true
significant_indentation = true
block_introducer = ":"
```

Chaves de configuração desconhecidas, tipos de erros, posições de símbolos desconhecidas e combinações não suportadas devem ser relatadas como erros e não podem ser ignoradas silenciosamente como metadados normais. A versão da estrutura de configuração e a versão do idioma são gerenciadas separadamente para evitar confundir atualizações de formato de configuração com atualizações de capacidade de idioma.

### Extensão primeiro

A direção padrão é extensão: os padrões `fn`, `i64`, `->`, `{}` e outros métodos de escrita continuarão válidos e apenas formulários adicionais serão adicionados à configuração. Dessa forma, a biblioteca padrão, os artefatos de macro e as ferramentas de geração de código sempre podem gerar a sintaxe vy padrão.

Substituições com perdas que podem invalidar a redação padrão não fazem parte da direção padrão e são reservadas apenas como questões de revisão de acompanhamento independente. Consulte os limites do escopo no final do artigo para obter detalhes.

## Palavras-chave, nomes de tipos e aliases de operadores

### alias de palavra-chave

Configuração do conceito:

```toml
[syntax.aliases]
fn = "函数"
let = "令"
if = "如果"
else = "否则"
return = "返回"
```

Métodos de redação do candidato correspondentes:

```vy
函数 相加(a: i64, b: i64) -> i64 {
    如果 a > b {
        返回 a;
    } 否则 {
        返回 b;
    }
}
```

No modo estendido, os padrões `fn`, `let`, `if`, etc. ainda são válidos. O alias só entra em vigor no local do código-fonte correspondente e não afeta strings, comentários e texto do documento.

O rascunho não permite cadeias de alias, definições circulares, múltiplos alvos com o mesmo nome e conflitos não registrados. Palavras reservadas que ainda não adquiriram semântica não podem adquirir capacidades antecipadamente por meio de aliases.

### Aliases de nome de tipo integrados

Configuração do conceito:

```toml
[syntax.aliases]
i64 = "long"
i8 = "int8"
```

Métodos de redação do candidato:

```vy
fn add(a: long, b: long) -> long {
    a + b
}
```

Entre eles, `long` é sempre equivalente ao `i64` de largura fixa e não herda a largura `long` dependente da plataforma na linguagem C, nem introduz conversão implícita ou comportamento de overflow diferente.

Os aliases de nome de tipo só têm efeito em posições de tipo. Quando uma variável, campo ou função é denominada `long`, ela não deve ser reescrita como `i64`. Se uma declaração de módulo, importação ou expansão de macro produzir um tipo real com o mesmo nome, um conflito deverá ser relatado e a precedência oculta não poderá ser estabelecida.

Os aliases não são declarações de novos tipos, não são exportados ou importados e não inserem interfaces públicas, nomes de símbolos ou convenções de chamada. Interfaces e diagnósticos vistos por outros pacotes ainda usam `i64`.

### Aliases de operadores existentes

Configuração do conceito:

```toml
[syntax.aliases]
"+" = "加"
"==" = "等于"
```

Métodos de redação do candidato:

```vy
a 加 b
a 等于 b
```

Eles ainda representam `a + b` e `a == b` respectivamente, e precedência, associatividade, regras de curto-circuito e semântica de avaliação permanecem inalteradas.

Isto não é equivalente a uma chamada de função intermediária nomeada. Resolução de nomes de funções, sobrecarga, transferência de parâmetros e tipos de retorno não são simples aliases. A primeira versão não permite tais capacidades, nem permite que os usuários personalizem a prioridade dos operadores numéricos.

## Símbolos de contexto e delimitadores

### explicado pela posição gramatical

Os símbolos de substituição precisam ser limitados a locais específicos e a substituição global de texto não pode ser realizada em todo o código-fonte. Por exemplo, o rascunho discute delimitadores de tipo de parâmetro, delimitadores de retorno de declaração de função e delimitadores de corpo de função, respectivamente:

```toml
[syntax.roles]
parameter_type_separator = [":", "<-"]
fn_decl_return_separator = ["->", ":"]
function_body_open = ["{", "["]
function_body_close = ["}", "]"]
```

Formulário de candidato correspondente:

```vy
func add(i<-int8): i8 [
    i
]
```

Seu significado alvo é equivalente a:

```vy
fn add(i: i8) -> i8 {
    i
}
```

Aqui `<-` desempenha apenas o papel de separação na posição do tipo de parâmetro, o `:` assinado desempenha apenas o papel de separação no retorno da função e `[]` desempenha apenas o papel de delimitação na posição do corpo da função. Matrizes, índices, campos de estrutura, tipos de função e fechamentos não devem ser alterados acidentalmente por configurações não relacionadas.

Os símbolos de retorno em declarações de função, tipos de função, fechamentos e assinaturas de interface externa precisam ser registrados separadamente. Só porque um local aceita um símbolo alternativo não significa que outros locais o aceitem automaticamente.

### Conflitos e limites lexicais

Os símbolos personalizados são processados de acordo com a correspondência mais longa determinada e `::` não pode ser dividido em dois `:`. Strings, caracteres, comentários e texto do documento não são incluídos na substituição.

Se existirem múltiplas interpretações jurídicas do mesmo input num determinado local, a localização e os significados alternativos devem ser indicados. A semântica não pode ser determinada silenciosamente por "array primeiro", "bloco primeiro", "última configuração entra em vigor" ou pela ordem das tentativas de análise.

## Formulário de declaração de função alternativa

O rascunho estuda a forma funcional dos tipos de retorno prefixados. Configuração do conceito:

```toml
[syntax.aliases]
i64 = "long"

[syntax.forms]
function = ["standard", "prefix-return"]
```

Métodos de redação do candidato:

```vy
long add(a: long, b: long) {
    a + b
}
```

Formulário padrão equivalente:

```vy
fn add(a: i64, b: i64) -> i64 {
    a + b
}
```

O primeiro `long` representa o tipo de retorno, não um nome de função ou um identificador comum. Ambos os formulários devem expressar conjuntamente nomes, genéricos, parâmetros, tipos de retorno, restrições e corpos de função, e estar sujeitos à mesma verificação de tipo.

O primeiro escopo do estudo considera apenas funções livres, tipos de retorno explícitos, parâmetros ordinários e corpos de funções com colchetes. Funções assíncronas, interfaces externas, métodos trait/impl, genéricos complexos e corpos de funções recuados precisam ser avaliados individualmente e não são incluídos automaticamente. Funções sem valor de retorno ainda podem usar o formato `fn` padrão sem introduzir as regras `void` de outras linguagens.

## formulário de três partes para

Configuração do conceito:

```toml
[syntax.forms]
for = ["standard", "three-clause"]
```

Métodos de redação do candidato:

```vy
for (i = 0; i < 10; i++) {
    println(i);
}
```

### Semântica de sugestão

1. `i = 0` cria uma nova ligação de variável dentro do escopo do loop e a inicialização é executada apenas uma vez.
2. Variáveis de loop só são visíveis dentro do loop; ligações externas com o mesmo nome são obscurecidas durante o loop.
3. A condição é julgada primeiro em cada iteração e o resultado da condição deve ser `bool`.
4. Depois que o corpo do loop termina normalmente, a etapa é executada e, em seguida, o próximo julgamento da condição é inserido.
5. Esta camada `continue` primeiro termina o corpo do loop atual e executa a etapa e, em seguida, determina a próxima condição.
6. Esta camada `break` sai diretamente sem pisar.
7. A modificação de `i` no corpo do loop afetará as condições e etapas subsequentes.
8. O estouro de etapa segue as regras de verificação de vy e não herda o comportamento indefinido de C.

`return`, loops aninhados e limpeza de recursos também devem manter uma ordem explícita. Os valores locais de cada rodada do corpo do loop são limpos antes da etapa e o escopo do loop é limpo ao sair; qualquer caminho não pode ser vazado ou limpo repetidamente.

Você não pode simplesmente reescrever o `for` de três estágios em um `while` comum com a etapa no final do corpo do loop, porque `continue` pulará a etapa. Nem sempre pode ser reescrito como iteração de intervalo, porque o corpo do loop pode modificar a variável de controle.

`i++` é apenas uma abreviatura candidata para `i += 1` nas posições da etapa do loop e o resultado da expressão é descartado. Portanto, não se torna um operador pós-fixado global, e os dois pontos e vírgulas entre parênteses sempre permanecem como separadores de cláusulas.

A primeira edição não considera cláusulas omitidas, múltiplas inicializações, múltiplas etapas ou declarações complexas.

## Ponto e vírgula opcional

O objetivo dos pontos-e-vírgulas opcionais é aceitar novas linhas significativas, e não complementar automaticamente pontos-e-vírgulas arbitrários.

Formulário de candidato:

```vy
fn add(a: i64, b: i64) -> i64 {
    let x = a
    let y = b
    x + y
}
```

O projeto de regras inclui:

- Dentro de `()` nas listas de expressões e parâmetros, as novas linhas são continuadas por padrão.
- Dentro de `[]` em posições como matrizes e índices, as quebras de linha continuam por padrão.
- Dentro do bloco de instruções `{}`, uma nova linha após a instrução completa pode encerrar a instrução.
- Formulários incompletos, como operadores, vírgulas e pontos, devem ser continuados em uma nova linha.
- Uma nova linha encerra uma instrução somente se a gramática permitir o final de uma instrução completa.
- O ponto e vírgula sempre pode ser escrito explicitamente, para uso com múltiplas instruções em uma linha ou para desambiguação ativa.
- A quebra de linha diretamente após `return` significa que nenhuma expressão foi retornada; parênteses ou outras formas explícitas de continuação de linha são necessárias para retornar a próxima linha de expressão.
- Peça ponto e vírgula ou parênteses quando não tiver certeza e dê um diagnóstico.

Campos estruturais, conteúdo de macro e outros locais com regras de layout especiais não aplicam diretamente regras comuns de bloco de instruções. O ponto e vírgula na cláusula de três parágrafos `for` não pode ser omitido.

## bloco de recuo

O rascunho do estudo expressa blocos de instruções com dois pontos, novas linhas e recuo, mantendo a forma de chaves:

```vy
fn log(message: str):
    println(message)
```

Os tipos de retorno e os descritores de bloco podem ser diferenciados por posição:

```vy
fn add(a: i64, b: i64) : i64:
    a + b
```

O primeiro dois pontos é seguido pelo tipo e desempenha o papel de separação de retorno; o segundo dois pontos é seguido por quebras de linha e recuo e desempenha a função de orientação do bloco. Os dois pontos após a assinatura em `fn log(message: str):` são agrupados diretamente, indicando assim o início do bloco e não um tipo de retorno ausente.

### Regras de segurança de recuo

- A reversão deve atingir um nível ancestral existente.
- A mistura de tabulações com espaços, caracteres de controle invisíveis e caracteres de controle bidirecionais deve ser diagnosticada.
- Linhas em branco e linhas de comentários puras não alteram o nível de recuo.
- `else` deve corresponder ao nível correspondente a `if`.
- Locais gramaticais para os quais o layout ainda não é suportado devem ser explicitamente rejeitados.
- Blocos recuados vazios são ilegais; funções vazias continuam a usar o formato de chave padrão, como `fn noop() {}`.

O rascunho não apresenta `pass`. A permissão para misturar colchetes e recuo no mesmo arquivo pode ser determinada pela política de estilo da ferramenta de formatação, mas os colchetes padrão são sempre analisáveis.

## Compatibilidade de macro, pacote cruzado e ferramentas

Diferentes estilos de escrita podem ser escolhidos para diferentes pacotes. A configuração do definidor de macro e do chamador deve manter limites separados e não pode depender de uma tabela de alias de variáveis globais.

No modo estendido, macros e ferramentas sempre podem gerar sintaxe vy padrão. Todas as entradas que convertem o texto novamente em sintaxe precisam ser configuradas explicitamente e não podem ler o estado global implícito da máquina.

Se um determinado formulário alternativo não puder ser capturado, expandido, reanalisado ou diagnosticado corretamente por uma macro, um erro deverá ser relatado explicitamente ao configurá-lo ou chamá-lo. Ele não pode primeiro deixar o código-fonte comum passar e depois analisar silenciosamente o erro na macro.

A documentação pública do pacote, as interfaces entre pacotes e os diagnósticos usam nomes totalmente qualificados por padrão. As ferramentas de formatação e migração precisam preservar a ortografia original, a localização do código-fonte e as informações de layout, além de oferecer suporte à conversão explícita entre estilos de projeto e formulários padrão.

## Diagnóstico, cache e segurança

### Princípios de diagnóstico

- O erro de configuração aponta para a chave e o valor específicos de `vy.toml`.
- Erros de análise indicam tanto a notação padrão quanto a notação aceita pela configuração atual.
- Erros em funções de substituição, loops e layouts apontam para os trechos que o usuário realmente escreveu.
- A verdadeira ambiguidade lista os significados candidatos e não seleciona silenciosamente as prioridades.
- Evite erros em cascata, travamentos ou loops infinitos quando a forma não puder ser determinada.

### Construção reproduzível

O conteúdo da configuração e sua versão de formato precisam ser incluídos na identidade do cache relevante. Apenas ajustar a ordem das chaves, espaços em branco ou comentários não deve alterar a identidade da configuração; alterações reais na configuração semântica devem invalidar o cache associado.

Depois que a análise da configuração falhar, você não poderá continuar a usar o produto de configuração antigo. Interfaces públicas, símbolos e convenções de chamada usam identidades padrão e não mudam quando um pacote adota um alias.

### Unicode e restrições de recursos

Os aliases exigem regras explícitas de normalização Unicode e rejeitam caracteres de controle bidirecionais, caracteres invisíveis de largura zero e outros caracteres de controle enganosos. A configuração não deve conter código executável, consultas implícitas de ambiente ou acesso à rede.

O caminho padrão deve manter os custos de processamento existentes. Depois que a configuração é habilitada, o rascunho requer correspondência determinística, antecipação limitada e limites de recursos claros, e não usa duplicação de código-fonte, substituição regular, retrocesso ilimitado ou verificação completa repetida do código-fonte.

## limite de alcance

O design da primeira versão não promete os seguintes recursos:

- Substituição de configuração em nível de arquivo.
- Substituição `[]` para qualquer bloco de instruções.
- Qualquer gramática, qualquer rearranjo de partes da declaração ou qualquer precedência de operador.
- O formulário de retorno anexado de todos os métodos assíncronos, de interface externa e de trait/impl.
- Cláusulas opcionais e múltiplas expressões para o `for` de três parágrafos.
- Global `++`/`--`.
- Chamada de função intermediária nomeada.
- Suporte completo ao portfólio para qualquer formato alternativo e todas as combinações de layouts, macros e ferramentas.

Combinações não listadas explicitamente devem ser tratadas como não suportadas, em vez de deixadas para as suposições do compilador.

### Revisão independente de substituições com perdas

A substituição com perdas pode tornar a escrita padrão inválida no pacote atual. Por exemplo, a troca dos significados de `:` e `<-` afetará o código-fonte e os produtos macro existentes, portanto, não pertence à direção de expansão padrão.

Se for reavaliado no futuro, o mapeamento deverá atuar simultaneamente no símbolo original e não poderá produzir resultados em cascata através de múltiplas rodadas de substituição de texto; ele também deve fornecer um canal de geração de sintaxe padrão claro e garantir que a configuração não seja propagada para dependências ou chamadores. Somente após a estabilização do modelo de expansão será necessário discutir se devemos continuar nesta direção.

## Sequência de pesquisa de acompanhamento

O rascunho propõe prosseguir em etapas, com cada etapa exigindo uma revisão separada:

1. **Verificação de configuração e caminho padrão**: congele a estrutura de configuração, as funções e as regras de compatibilidade para garantir que permaneçam completamente inalteradas quando não estiverem ativadas.
2. **Alases básicos**: estude palavras-chave, nomes de tipos integrados e aliases de operadores existentes.
3. **Símbolos contextuais e formas funcionais**: trata símbolos específicos de posição e funções de tipo de retorno prefixadas.
4. **Loop de três estágios**: verifique o escopo, as etapas, o controle aninhado e a limpeza de recursos e, em seguida, considere a abreviação das etapas.
5. **Compatibilidade entre macros e pacotes**: esclareça os limites de macros e ferramentas entre diferentes configurações.
6. **Recursos de layout**: explore primeiro os pontos e vírgulas opcionais, depois os blocos de recuo e os diagnósticos e formatação que os acompanham.
7. **Revisão de substituição com perdas**: reavalie a necessidade somente depois que o padrão de escala estiver estabilizado.

Cada recurso é adequado para revisão de implementação somente se tiver equivalência semântica, diagnóstico claro, compatibilidade de ferramentas, reprodutibilidade de cache e resultados de caminho de compilação consistentes.
