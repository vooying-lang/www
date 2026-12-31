---
subtitle: Projet de conception expérimentale · Pas encore mis en œuvre
intro: Étudiez la forme d'écriture du code source sélectionnée par la configuration du projet, tout en conservant une syntaxe standard, une sémantique unique et aucune surcharge d'exécution supplémentaire.
points:
  - Mots-clés, noms de types et alias d'opérateur
  - Formulaires candidats de déclarations, de boucles et de mise en page
  - Macros, packages croisés et limites de diagnostic
label: EXPERIMENTAL DRAFT
---

# Style d'écriture configurable

> **Ébauche de conception expérimentale · Pas encore mis en œuvre. ** Cet article organise les capacités candidates et les limites de conception sans modifier la syntaxe vy actuelle ni le comportement de compilation. Les clés de configuration, les fragments de configuration et les méthodes d'écriture alternatives dans cet article sont des exemples de conception et ne seront pas acceptés par `vyc` actuellement.

## Présentation des fonctionnalités

La recherche sur les styles d'écriture configurables vise à permettre aux projets de choisir une forme d'écriture de code source plus adaptée à l'équipe ou à la communauté sans changer la sémantique du programme. Il modifie uniquement l'expression du code source et ne donne pas accès aux types, à l'évaluation ou aux règles d'exécution d'autres langages.

Le projet contient six catégories de capacités candidates :

- Orthographes supplémentaires pour les mots-clés, les noms de types intégrés et les opérateurs existants.
- Symboles alternatifs pour des positions spécifiques telles que les paramètres, les valeurs de retour et les corps de fonction.
- Fonction de type de retour préfixé et expression en trois étapes `for`.
- Blocs de point-virgule et de retrait facultatifs.
- Contraintes associées à des macros, des versions multi-packages, des diagnostics et des outils de formatage.
- Diagnostic clair des conflits, des ambiguïtés et des combinaisons non prises en charge.

### principes fondamentaux

1. **Aucun changement par défaut** : lorsque la configuration n'est pas activée, les mots-clés, points-virgules, accolades, macros, diagnostics et code généré existants restent intacts.
2. **Les méthodes d'écriture standard sont toujours disponibles** : la direction par défaut ajoute uniquement des méthodes d'écriture, et le code source, les macros et les outils de génération de code existants ont toujours une base grammaticale commune.
3. **La sémantique reste unique** : la propriété, la vérification des emprunts, les types, les débordements, les conventions d'appel, le flux de contrôle et l'ordre d'évaluation ne changent pas avec le style d'écriture.
4. **Isolement entre projets** : La configuration n'affecte que le package actuel, les dépendances et les appelants ne sont pas obligatoires et les interfaces publiques utilisent des noms standards par défaut.
5. **Les ambiguïtés ne doivent pas être résolues en silence** : les duplications, les conflits, les analyses juridiques multiples et les combinaisons non prises en charge devraient toutes entraîner des erreurs bruyantes.
6. **Zéro surcharge d'exécution** : les différences d'écriture sont éliminées au moment de la compilation et aucune recherche de table d'exécution, répartition syntaxique ou objet auxiliaire n'est introduit.

## Configurer le modèle

### Configuration au niveau du projet

Le projet ne prend en compte que la configuration dans la racine du package `vy.toml`. La configuration est soumise avec le code source et toutes les cibles du package partagent le même ensemble de règles ; le package dépendant n'hérite pas de la configuration de l'appelant et celui-ci ne sera pas obligé de modifier la méthode d'écriture par le package dépendant.

La première version n'ouvre pas la couverture au niveau des fichiers et ne lit pas non plus les vocabulaires privés dans les répertoires d'utilisateurs. Cela évite les priorités floues causées par la fusion de plusieurs couches de configurations et garantit des résultats cohérents pour le même projet sur différentes machines.

Ce qui suit est un exemple conceptuel complet, **utilisé uniquement pour illustrer la structure de conception** :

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

Les clés de configuration inconnues, les types d'erreurs, les positions de symboles inconnues et les combinaisons non prises en charge doivent être signalées comme des erreurs et ne peuvent pas être ignorées silencieusement comme les métadonnées normales. La version de la structure de configuration et la version linguistique sont gérées séparément pour éviter de confondre les mises à niveau du format de configuration avec les mises à niveau des fonctionnalités linguistiques.

### Extension d'abord

La direction par défaut est l'extension : les normes `fn`, `i64`, `->`, `{}` et d'autres méthodes d'écriture continueront d'être valides, et seuls des formulaires supplémentaires seront ajoutés à la configuration. De cette façon, la bibliothèque standard, les artefacts de macro et les outils de génération de code peuvent toujours générer une syntaxe vy standard.

Les substitutions avec perte susceptibles d'invalider la rédaction standard ne font pas partie de l'orientation par défaut et sont uniquement réservées à titre de questions d'examen de suivi indépendant. Voir les limites de la portée à la fin de l'article pour plus de détails.

## Mots-clés, noms de types et alias d'opérateur

### alias de mot-clé

Configuration conceptuelle :

```toml
[syntax.aliases]
fn = "函数"
let = "令"
if = "如果"
else = "否则"
return = "返回"
```

Méthodes de rédaction des candidats correspondantes :

```vy
函数 相加(a: i64, b: i64) -> i64 {
    如果 a > b {
        返回 a;
    } 否则 {
        返回 b;
    }
}
```

En mode étendu, les normes `fn`, `let`, `if`, etc. sont toujours valables. L'alias ne prend effet qu'à l'emplacement du code source correspondant et n'affecte pas les chaînes, les commentaires et le texte du document.

Le projet n'autorise pas les chaînes d'alias, les définitions circulaires, les cibles multiples portant le même nom et les conflits non enregistrés. Les mots réservés qui n'ont pas encore acquis de sémantique ne peuvent pas acquérir de capacités à l'avance via des alias.

### Alias de nom de type intégré

Configuration conceptuelle :

```toml
[syntax.aliases]
i64 = "long"
i8 = "int8"
```

Méthodes de rédaction des candidats :

```vy
fn add(a: long, b: long) -> long {
    a + b
}
```

Parmi eux, `long` est toujours équivalent au `i64` à largeur fixe, et n'hérite pas de la largeur `long` dépendante de la plate-forme en langage C, ni n'introduit de conversion implicite ou de comportement de débordement différent.

Les alias de nom de type ne prennent effet que dans les positions de type. Lorsqu'une variable, un champ ou une fonction est nommé `long`, il ne doit pas être réécrit en `i64`. Si une déclaration de module, une importation ou une extension de macro produit un type réel portant le même nom, un conflit doit être signalé et une priorité cachée ne peut pas être établie.

Les alias ne sont pas de nouvelles déclarations de type, ne sont ni exportés ni importés et n'entrent pas dans les interfaces publiques, les noms de symboles ou les conventions d'appel. Les interfaces et les diagnostics vus par d'autres packages utilisent toujours `i64`.

### Alias d’opérateur existants

Configuration conceptuelle :

```toml
[syntax.aliases]
"+" = "加"
"==" = "等于"
```

Méthodes de rédaction des candidats :

```vy
a 加 b
a 等于 b
```

Ils représentent toujours respectivement `a + b` et `a == b`, et la préséance, l'associativité, les règles de court-circuit et la sémantique d'évaluation restent inchangées.

Cela n’équivaut pas à un appel de fonction intermédiaire nommé. La résolution du nom de fonction, la surcharge, le transfert de paramètres et les types de retour ne sont pas de simples alias. La première version ne permet pas de telles capacités et ne permet pas non plus aux utilisateurs de personnaliser la priorité des opérateurs numériques.

## Symboles et délimiteurs de contexte

### expliqué par la position grammaticale

Les symboles de remplacement doivent être limités à des emplacements spécifiques et le remplacement global du texte ne peut pas être effectué sur l'intégralité du code source. Par exemple, le projet traite respectivement des délimiteurs de type de paramètre, des délimiteurs de retour de déclaration de fonction et des délimiteurs de corps de fonction :

```toml
[syntax.roles]
parameter_type_separator = [":", "<-"]
fn_decl_return_separator = ["->", ":"]
function_body_open = ["{", "["]
function_body_close = ["}", "]"]
```

Formulaire de candidature correspondant :

```vy
func add(i<-int8): i8 [
    i
]
```

Sa signification cible équivaut à :

```vy
fn add(i: i8) -> i8 {
    i
}
```

Ici `<-` ne joue que le rôle de séparation dans la position du type de paramètre, le `:` signé ne joue que le rôle de séparation dans le retour de la fonction, et `[]` ne joue que le rôle de délimitation dans la position du corps de la fonction. Les tableaux, index, champs de structure, types de fonctions et fermetures ne doivent pas être accidentellement modifiés par une configuration indépendante.

Les symboles de retour dans les déclarations de fonction, les types de fonctions, les fermetures et les signatures d'interface externe doivent être enregistrés séparément. Ce n’est pas parce qu’un emplacement accepte un symbole alternatif que d’autres emplacements l’acceptent automatiquement.

### Conflits et limites lexicales

Les symboles personnalisés sont traités en fonction de la correspondance la plus longue déterminée et `::` ne peut pas être divisé en deux `:`. Les chaînes, caractères, commentaires et texte du document ne sont pas inclus dans le remplacement.

S'il existe plusieurs interprétations juridiques de la même entrée à un endroit donné, l'emplacement et les significations alternatives doivent être indiqués. La sémantique ne peut pas être déterminée silencieusement par "le tableau en premier", "le bloc en premier", "la dernière configuration prend effet" ou l'ordre des tentatives d'analyse.

## Formulaire de déclaration de fonction alternative

Le projet étudie la forme fonctionnelle des types de retour ajoutés au début. Configuration conceptuelle :

```toml
[syntax.aliases]
i64 = "long"

[syntax.forms]
function = ["standard", "prefix-return"]
```

Méthodes de rédaction des candidats :

```vy
long add(a: long, b: long) {
    a + b
}
```

Formulaire standard équivalent :

```vy
fn add(a: i64, b: i64) -> i64 {
    a + b
}
```

Le premier `long` représente le type de retour, pas un nom de fonction ou un identifiant ordinaire. Les deux formulaires doivent exprimer conjointement des noms, des génériques, des paramètres, des types de retour, des contraintes et des corps de fonction, et être soumis à la même vérification de type.

La première portée de l'étude ne considère que les fonctions libres, les types de retour explicites, les paramètres ordinaires et les corps de fonctions entre accolades. Les fonctions asynchrones, les interfaces externes, les méthodes trait/impl, les génériques complexes et les corps de fonctions indentés doivent être évalués individuellement et ne sont pas automatiquement inclus. Les fonctions sans valeur de retour peuvent toujours utiliser la forme standard `fn` sans introduire les règles `void` d'autres langages.

## formulaire en trois parties pour

Configuration conceptuelle :

```toml
[syntax.forms]
for = ["standard", "three-clause"]
```

Méthodes de rédaction des candidats :

```vy
for (i = 0; i < 10; i++) {
    println(i);
}
```

### Sémantique des suggestions

1. `i = 0` crée une nouvelle liaison de variable dans la portée de la boucle et l'initialisation n'est effectuée qu'une seule fois.
2. Les variables de boucle ne sont visibles que dans la boucle ; les liaisons externes portant le même nom sont masquées pendant la boucle.
3. La condition est jugée en premier à chaque itération et le résultat de la condition doit être `bool`.
4. Une fois le corps de la boucle terminé normalement, l'étape est exécutée, puis le jugement de condition suivant est entré.
5. Cette couche `continue` termine d'abord le corps de la boucle actuelle et exécute l'étape, puis détermine la condition suivante.
6. Cette couche `break` sort directement sans avancer.
7. La modification de `i` dans le corps de la boucle affectera les conditions et étapes suivantes.
8. Le dépassement d'étape suit les règles de vérification de vy et n'hérite pas du comportement non défini de C.

`return`, les boucles imbriquées et le nettoyage des ressources doivent également conserver un ordre explicite. Les valeurs locales de chaque tour du corps de la boucle sont effacées avant de passer à l'étape suivante, et la portée de la boucle est effacée à la sortie ; aucun chemin ne peut être divulgué ou nettoyé à plusieurs reprises.

Vous ne pouvez pas simplement réécrire le `for` en trois étapes dans un `while` ordinaire avec l'étape à la fin du corps de la boucle, car `continue` sautera l'étape. Il ne peut pas toujours être réécrit sous forme d'itération de plage, car le corps de la boucle peut modifier la variable de contrôle.

`i++` n'est qu'une abréviation candidate pour `i += 1` aux positions des étapes de boucle, et le résultat de l'expression est ignoré. Il ne devient donc pas un opérateur suffixe global, et les deux points-virgules entre parenthèses restent toujours des séparateurs de clauses.

La première édition ne prend pas en compte les clauses omises, les initialisations multiples, les étapes multiples ou les déclarations complexes.

## Point-virgule facultatif

Le but des points-virgules facultatifs est d’accepter des retours à la ligne significatifs, et non de compléter automatiquement des points-virgules arbitraires.

Formulaire de candidature :

```vy
fn add(a: i64, b: i64) -> i64 {
    let x = a
    let y = b
    x + y
}
```

Le projet de règles comprend :

- Dans `()`, dans les listes d'expressions et de paramètres, les nouvelles lignes se poursuivent par défaut.
- Dans `[]`, à des positions telles que les tableaux et les index, les sauts de ligne sont continués par défaut.
- Dans le bloc d'instructions `{}`, une nouvelle ligne après l'instruction complète peut mettre fin à l'instruction.
- Les formulaires incomplets tels que les opérateurs, les virgules et les points doivent être continués sur une nouvelle ligne.
- Une nouvelle ligne termine une instruction uniquement si la grammaire autorise la fin d'une instruction complète.
- Les points-virgules peuvent toujours être écrits explicitement, pour être utilisés avec plusieurs instructions sur une ligne ou pour une homonymie active.
- Le saut de ligne directement après `return` signifie qu'aucune expression n'est renvoyée ; des parenthèses ou d'autres formes de continuation de ligne explicites sont nécessaires pour renvoyer la ligne d'expression suivante.
- Demandez des points-virgules ou des parenthèses en cas de doute et donnez un diagnostic.

Les champs de structure, le contenu des macros et d'autres emplacements dotés de règles de présentation spéciales n'appliquent pas directement les règles de bloc d'instructions ordinaires. Le point-virgule dans la clause du `for` en trois paragraphes ne peut pas être omis.

## bloc de retrait

Le projet d'étude exprime des blocs d'instructions avec des deux-points, des nouvelles lignes et une indentation, tout en conservant la forme d'accolade :

```vy
fn log(message: str):
    println(message)
```

Les types de retour et les descripteurs de bloc peuvent être distingués par position :

```vy
fn add(a: i64, b: i64) : i64:
    a + b
```

Le premier deux-points est suivi du type et joue le rôle de séparation de retour ; le deuxième deux-points est suivi de sauts de ligne et d'indentation et joue le rôle de guidage de bloc. Les deux points après la signature dans `fn log(message: str):` s'enroulent directement, indiquant ainsi le début du bloc et non un type de retour manquant.

### Règles de sécurité contre l'indentation

- La restauration doit atteindre un niveau ancêtre existant.
- Le mélange de tabulations avec des espaces, des caractères de contrôle invisibles et des caractères de contrôle bidirectionnels doit être diagnostiqué.
- Les lignes vides et les lignes de commentaires purs ne modifient pas le niveau d'indentation.
- `else` doit correspondre au niveau correspondant à `if`.
- Les emplacements grammaticaux pour lesquels la mise en page n'est pas encore prise en charge doivent être explicitement rejetés.
- Les blocs vides en retrait sont illégaux ; les fonctions vides continuent d'utiliser la forme d'accolade standard, telle que `fn noop() {}`.

Le projet n'introduit pas `pass`. La question de savoir si vous êtes autorisé à mélanger des accolades et des indentations dans le même fichier peut être régie par la politique de style de l'outil de formatage, mais les accolades standard sont toujours analysables.

## Compatibilité des macros, des packages croisés et des outils

Différents styles d'écriture peuvent être choisis pour différents packages. La configuration du définisseur de macro et de l'appelant doit conserver des limites distinctes et ne peut pas s'appuyer sur une table d'alias de variable globale.

En mode étendu, les macros et les outils peuvent toujours générer une syntaxe vy standard. Toutes les entrées qui reconvertissent le texte en syntaxe doivent être explicitement configurées et ne peuvent pas lire l'état global implicite de la machine.

Si une certaine forme alternative ne peut pas être capturée, développée, ré-analysée ou diagnostiquée correctement par une macro, une erreur doit être signalée explicitement lors de sa configuration ou de son appel. Il ne peut pas d'abord laisser passer le code source ordinaire, puis analyser silencieusement l'erreur dans la macro.

La documentation des packages publics, les interfaces entre packages et les diagnostics utilisent par défaut des noms complets. Les outils de formatage et de migration doivent conserver l'orthographe d'origine, l'emplacement du code source et les informations de mise en page, et prendre en charge la conversion explicite entre les styles de projet et les formulaires standard.

## Diagnostics, mise en cache et sécurité

### Principes de diagnostic

- L'erreur de configuration pointe vers la clé et la valeur spécifiques de `vy.toml`.
- Les erreurs d'analyse indiquent à la fois la notation standard et la notation acceptée par la configuration actuelle.
- Les erreurs dans les fonctions de substitution, les boucles et les mises en page pointent vers les extraits de code réellement écrits par l'utilisateur.
- La véritable ambiguïté répertorie les significations des candidats et ne sélectionne pas silencieusement les priorités.
- Évitez les erreurs en cascade, les plantages ou les boucles infinies lorsque la forme ne peut pas être déterminée.

### Construction reproductible

Le contenu de la configuration et sa version de format doivent être inclus dans l'identité du cache appropriée. Le simple ajustement de l'ordre des touches, des espaces ou des commentaires ne devrait pas modifier l'identité de la configuration ; les véritables changements de configuration sémantique doivent invalider le cache associé.

Après l’échec de l’analyse de la configuration, vous ne pouvez pas continuer à utiliser l’ancien produit de configuration. Les interfaces publiques, les symboles et les conventions d'appel utilisent des identités standard et ne changent pas lorsqu'un package adopte un alias.

### Unicode et contraintes de ressources

Les alias nécessitent des règles de normalisation Unicode explicites et rejettent les caractères de contrôle bidirectionnels, les caractères invisibles de largeur nulle et autres caractères de contrôle trompeurs. La configuration ne doit pas contenir de code exécutable, de requêtes d'environnement implicites ou d'accès réseau.

Le chemin par défaut doit conserver les coûts de traitement existants. Une fois la configuration activée, le projet nécessite une correspondance déterministe, une anticipation limitée et des plafonds de ressources clairs, et n'utilise pas de duplication de code source, de remplacement régulier, de retour en arrière illimité ou d'analyse répétée complète du code source.

## limite de plage

La conception de la première version ne promet pas les fonctionnalités suivantes :

- Remplacement de la configuration au niveau du fichier.
- Remplacement `[]` pour tout bloc d'instructions.
- Toute grammaire, tout réarrangement des parties de déclaration ou toute priorité des opérateurs.
- Le formulaire de retour ajouté au début de toutes les méthodes asynchrones, d'interface externe, trait/impl.
- Clauses facultatives et expressions multiples pour le `for` en trois paragraphes.
- Mondial `++`/`--`.
- Appel de fonction intermédiaire nommé.
- Prise en charge complète du portefeuille pour toute forme alternative et toutes les combinaisons de mises en page, de macros et d'outils.

Les combinaisons non explicitement répertoriées doivent être traitées comme non prises en charge plutôt que laissées aux conjectures du compilateur.

### Examen indépendant des remplacements avec perte

Un remplacement avec perte peut rendre l'écriture standard invalide dans le package actuel. Par exemple, l'échange des significations de `:` et `<-` affectera le code source et les macro-produits existants, il n'appartient donc pas à la direction d'expansion par défaut.

S'il est réévalué ultérieurement, le mappage doit agir simultanément sur le symbole d'origine et ne peut pas produire de résultats en cascade via plusieurs cycles de remplacement de texte ; il doit également fournir un canal de génération de syntaxe standard clair et garantir que la configuration n'est pas propagée aux dépendances ou aux appelants. Ce n’est qu’une fois le modèle d’expansion stabilisé qu’il sera nécessaire de discuter de l’opportunité de poursuivre dans cette direction.

## Séquence de recherche de suivi

Le projet propose de procéder par étapes, chaque étape nécessitant un examen distinct :

1. **Vérification de la configuration et chemin par défaut** : gelez la structure de configuration, les rôles et les règles de compatibilité pour garantir qu'ils restent complètement inchangés lorsqu'ils ne sont pas activés.
2. **Alias de base** : étudiez les mots-clés, les noms de types intégrés et les alias d'opérateur existants.
3. **Symboles contextuels et formulaires fonctionnels** : gère les symboles spécifiques à la position et les fonctions de type de retour ajoutées.
4. **Boucle en trois étapes** : vérifiez la portée, l'étape, le contrôle imbriqué et le nettoyage des ressources, puis envisagez l'abréviation étape par étape.
5. **Compatibilité des macros et des packages** : clarifiez les limites des macros et des outils entre les différentes configurations.
6. **Capacités de mise en page** : explorez d'abord les points-virgules facultatifs, puis les blocs de retrait ainsi que les diagnostics et le formatage qui les accompagnent.
7. **Examen de remplacement avec perte** : réévaluez la nécessité uniquement une fois que le modèle de mise à l'échelle s'est stabilisé.

Chaque fonctionnalité ne convient à l'examen de l'implémentation que si elle présente une équivalence sémantique, un diagnostic clair, une compatibilité des outils, une reproductibilité du cache et des résultats de chemin de compilation cohérents.
