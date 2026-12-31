---
subtitle: Manual de linha de comando · Construção e predefinições do projeto
---

# Construção do projeto e predefinições

```bash
vy build -D
vy build -R
vy build -Rs
vy build -Rf
vy build -Rsmall
```

| Padrão | posição |
|---|---|
| `-D` | Depurar, priorizando velocidade de iteração; alertará claramente sobre a degradação do cheque de empréstimo |
| `-R` / `-Rs` | ReleaseSafe, mantém arquivos de segurança de produção totalmente verificados |
| `-Rf` | ReleaseFast, feche explicitamente a verificação correspondente |
| `-Rsmall` | ReleaseSmall, orientado para otimização do volume do produto final |

O produto é gravado em `target/<档>/<name>` conforme configurado. Parâmetros personalizados de perfil, otimização, inspeção e volume são compartilhados por `vy` e `vyc build`.
