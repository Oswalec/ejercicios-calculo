---
titulo: "Inversa de una función logarítmica"
tema: "funciones"
seccion: "funciones-inversas"
dificultad: "basico"
metodo: "Despeje con la exponencial"
orden: 6
grafica:
  ubicacion: "solucion"
  x: [-1, 9]
  y: [-0.5, 5.7]
  curvas:
    - expr: "ln(x - 2) + 3"
      etiqueta: 'f(x) = \ln(x - 2) + 3'
      desde: 2.001
    - expr: "e^(x - 3) + 2"
      etiqueta: 'f^{-1}(x) = e^{x - 3} + 2'
    - expr: "x"
      etiqueta: 'y = x'
      estilo: "referencia"
  descripcion: "f(x) = ln(x − 2) + 3 y su inversa e^(x − 3) + 2 son simétricas respecto de y = x; sus asíntotas son x = 2 e y = 2."
---

## Enunciado

Halla la inversa de $f(x) = \ln(x - 2) + 3$, con dominio $(2, \infty)$.

## Solución

1. $f$ es creciente en $(2, \infty)$, así que es inyectiva. Su rango es $\mathbb{R}$, porque el logaritmo toma todos los valores reales.
2. Despejamos: $y = \ln(x - 2) + 3$, es decir, $\ln(x - 2) = y - 3$.
3. Aplicamos la exponencial: $x - 2 = e^{y - 3}$, de donde $x = e^{y - 3} + 2$.
4. Intercambiamos variables: $f^{-1}(x) = e^{x - 3} + 2$, con dominio $\mathbb{R}$ y rango $(2, \infty)$.

**Resultado final:** $f^{-1}(x) = e^{x - 3} + 2$
