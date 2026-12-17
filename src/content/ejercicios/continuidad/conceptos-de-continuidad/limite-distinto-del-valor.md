---
titulo: "El límite existe pero no coincide con el valor"
tema: "continuidad"
seccion: "conceptos-de-continuidad"
dificultad: "basico"
metodo: "Verificación de las tres condiciones de continuidad"
orden: 3
grafica:
  ubicacion: "solucion"
  x: [-1, 5]
  y: [-1, 7]
  curvas:
    - expr: "x + 2"
      etiqueta: 'y = \dfrac{x^2 - 4}{x - 2}'
  puntos:
    - x: 2
      y: 4
      etiqueta: '(2, 4)'
      abierto: true
    - x: 2
      y: 3
      etiqueta: 'f(2) = 3'
  descripcion: "Para x ≠ 2 la gráfica es la recta y = x + 2, con un hueco en (2, 4); el valor f(2) = 3 está fuera de la recta."
---

## Enunciado

Sea

$$
f(x) = \begin{cases} \dfrac{x^2 - 4}{x - 2}, & x \neq 2 \\ 3, & x = 2 \end{cases}
$$

¿Es continua en $x = 2$?

## Solución

1. **Definición**: $f$ es continua en $a$ si se cumplen las tres condiciones

   $$
   \text{(i) } f(a) \text{ existe}, \qquad \text{(ii) } \lim_{x \to a} f(x) \text{ existe}, \qquad \text{(iii) } \lim_{x \to a} f(x) = f(a)
   $$
2. **Condición (i)**: $f(2) = 3$.
3. **Condición (ii)**: para $x \neq 2$ simplificamos,

   $$
   \frac{x^2 - 4}{x - 2} = \frac{(x - 2)(x + 2)}{x - 2} = x + 2 \implies \lim_{x \to 2} f(x) = 4
   $$

4. **Condición (iii)**: $4 \neq 3$. **Falla**.
5. **Tipo**: el límite existe pero no coincide con el valor: discontinuidad **removible**. Se arregla redefiniendo $f(2) = 4$.

**Resultado final:** $f$ no es continua en $x = 2$, porque $\displaystyle \lim_{x \to 2} f(x) = 4 \neq f(2) = 3$.
