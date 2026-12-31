---
subtitle: Biblioteca Padrão · Arquivos e Tratamento de Falhas
---

# Arquivos e tratamento de falhas

Os recursos de arquivo estão localizados no módulo `fs`. A leitura e a gravação retornarão `Result`, e o chamador precisa lidar explicitamente com sucesso e falha:

```vy
match fs::read("hello.txt") {
    Ok(text) => println(text),
    Err(error) => println(error),
}
```

As interfaces de arquivos e sistemas dependem do ambiente host. Ao direcionar bare metal ou outros ambientes restritos, você deve primeiro confirmar se os recursos correspondentes estão disponíveis.
