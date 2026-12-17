---
titulo: "Teorema del encaje con cotas dadas"
tema: "limites"
seccion: "fundamentos"
dificultad: "basico"
metodo: "Teorema del encaje"
orden: 7
grafica:
  ubicacion: "solucion"
  x: [-2, 2]
  y: [0, 7]
  curvas:
    - expr: "3 - x^2"
      etiqueta: 'y = 3 - x^2'
    - expr: "3 + x^2"
      etiqueta: 'y = 3 + x^2'
  regiones:
    - arriba: "3 + x^2"
      abajo: "3 - x^2"
      desde: -2
      hasta: 2
      estilo: "secundaria"
  puntos:
    - x: 0
      y: 3
      etiqueta: '(0, 3)'
  descripcion: "f queda atrapada en la región sombreada entre y = 3 − x² e y = 3 + x²; ambas cotas valen 3 en x = 0, así que f(x) → 3."
---

## Enunciado

Si para todo $x$ se cumple

$$
3 - x^2 \le f(x) \le 3 + x^2,
$$

calcula $\displaystyle \lim_{x \to 0} f(x)$.

## Solución

1. **Teorema del encaje** (o del sándwich): si $g(x) \le f(x) \le h(x)$ cerca de $a$ y

   $$
   \lim_{x \to a} g(x) = \lim_{x \to a} h(x) = L
   $$

   entonces $\lim_{x \to a} f(x) = L$.
2. **Identificamos las cotas**: $g(x) = 3 - x^2$ (inferior) y $h(x) = 3 + x^2$ (superior). La desigualdad vale para todo $x$.
3. **Límite de cada cota** en $x \to 0$:

   $$
   \lim_{x \to 0} \left(3 - x^2\right) = 3, \qquad \lim_{x \to 0} \left(3 + x^2\right) = 3
   $$

4. **Conclusión**: las dos cotas tienden a $3$ y $f$ queda atrapada entre ellas, así que $\lim_{x \to 0} f(x) = 3$.

**Resultado final:** $\displaystyle \lim_{x \to 0} f(x) = 3$
