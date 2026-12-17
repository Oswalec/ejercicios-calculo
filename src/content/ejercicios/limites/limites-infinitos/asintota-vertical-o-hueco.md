---
titulo: "¿Asíntota vertical o hueco?"
tema: "limites"
seccion: "limites-infinitos"
dificultad: "intermedio"
metodo: "Factorización y límites laterales en cada discontinuidad"
orden: 5
grafica:
  ubicacion: "solucion"
  x: [-4, 6]
  y: [-5, 5]
  curvas:
    - expr: "(x + 1)/(x^2 - x - 2)"
      etiqueta: 'f(x) = \dfrac{x + 1}{x^2 - x - 2}'
  segmentos:
    - de: [2, -5]
      a: [2, 5]
      estilo: "referencia"
  puntos:
    - x: -1
      y: -0.3333
      etiqueta: '(−1, −1/3)'
      abierto: true
  descripcion: "f tiene una asíntota vertical en x = 2 (punteada) y un hueco en (−1, −1/3), donde el factor x + 1 se simplifica."
---

## Enunciado

Sea

$$
f(x) = \frac{x + 1}{x^2 - x - 2}
$$

Determina el comportamiento de $f$ cerca de cada valor donde se anula el denominador.

## Solución

1. **Factorizamos** el denominador:

   $$
   x^2 - x - 2 = (x - 2)(x + 1)
   $$

   Se anula en $x = 2$ y $x = -1$. Hay que estudiar cada punto por separado.
2. **En $x = -1$** el numerador también se anula ($\frac{0}{0}$). Simplificamos:

   $$
   f(x) = \frac{x + 1}{(x - 2)(x + 1)} = \frac{1}{x - 2}, \qquad x \neq -1
   $$

   $$
   \lim_{x \to -1} f(x) = \frac{1}{-1 - 2} = -\frac{1}{3}
   $$

   El límite es finito: hay un **hueco** en $\left(-1, -\frac{1}{3}\right)$, no una asíntota.
3. **En $x = 2$**: la forma simplificada da $\frac{1}{0}$, así que el límite es infinito.

   | Lado | $x - 2$ | $f(x) = \frac{1}{x - 2}$ |
   | --- | --- | --- |
   | $x \to 2^-$ | $\to 0^-$ | $\to -\infty$ |
   | $x \to 2^+$ | $\to 0^+$ | $\to +\infty$ |

4. **Conclusión**: $x = 2$ es asíntota vertical; en $x = -1$ la discontinuidad es removible.

**Resultado final:** Asíntota vertical en $x = 2$, con $\displaystyle \lim_{x \to 2^-} f(x) = -\infty$ y $\displaystyle \lim_{x \to 2^+} f(x) = +\infty$; hueco en $x = -1$, con $\displaystyle \lim_{x \to -1} f(x) = -\frac{1}{3}$.
