---
subtitle: Manual de línea de comandos · Espacio de trabajo y dependencias
---

# Espacio de trabajo y dependencias

`vy.toml`, código fuente y `vy.lock` opcional componen el proyecto. Los miembros del espacio de trabajo se asignan a DAG de acción determinista y las dependencias se ejecutan antes que los consumidores; la misma ola de dependencia se puede ejecutar en paralelo y los resultados aún se agregan en un orden determinista.

Las identidades de los paquetes, las interfaces y las instantáneas del código fuente de las que depende la ruta se ingresarán en la huella digital de compilación. Las extracciones de registro, `build.vy` y los incrementos de nivel semántico aún están incompletos.
