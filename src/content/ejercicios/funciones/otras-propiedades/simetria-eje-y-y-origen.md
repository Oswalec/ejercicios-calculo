---
titulo: "Simetría respecto del eje y y del origen"
tema: "funciones"
seccion: "otras-propiedades"
dificultad: "basico"
metodo: "Criterios f(−x) = f(x) y f(−x) = −f(x)"
orden: 4
grafica:
  ubicacion: "solucion"
  x: [-5, 5]
  y: [-1.5, 1.5]
  curvas:
    - expr: "x^2/(x^4 + 1)"
      etiqueta: 'f(x) = \dfrac{x^2}{x^4 + 1}'
    - expr: "x^3/(x^2 + 4)"
      etiqueta: 'g(x) = \dfrac{x^3}{x^2 + 4}'
  descripcion: "La gráfica de f (verde) es un espejo respecto del eje y; la de g (ámbar) queda igual al girarla 180° alrededor del origen."
---

## Enunciado

Determina el tipo de simetría de las gráficas de

$$
f(x) = \frac{x^2}{x^4 + 1}, \qquad g(x) = \frac{x^3}{x^2 + 4}
$$

## Solución

1. **Criterio**: la gráfica es simétrica respecto del eje $y$ si la función es par ($f(-x) = f(x)$), y respecto del origen si es impar ($f(-x) = -f(x)$). Ambos dominios son $\mathbb{R}$, simétricos.
2. **$f$**: las potencias pares no cambian con el signo:

   $$
   f(-x) = \frac{(-x)^2}{(-x)^4 + 1} = \frac{x^2}{x^4 + 1} = f(x)
   $$

   Es **par**: simétrica respecto del eje $y$.
3. **$g$**: la potencia impar del numerador cambia de signo y el denominador no:

   $$
   g(-x) = \frac{(-x)^3}{(-x)^2 + 4} = \frac{-x^3}{x^2 + 4} = -g(x)
   $$

   Es **impar**: simétrica respecto del origen.

**Resultado final:** La gráfica de $f$ es simétrica respecto del eje $y$; la de $g$, respecto del origen.
