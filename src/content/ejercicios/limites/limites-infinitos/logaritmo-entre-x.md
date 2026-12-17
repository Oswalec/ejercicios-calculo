---
titulo: "Logaritmo entre x cerca de cero por la derecha"
tema: "limites"
seccion: "limites-infinitos"
dificultad: "intermedio"
metodo: "Producto de límites infinitos"
orden: 6
grafica:
  ubicacion: "solucion"
  x: [-0.5, 5]
  y: [-8, 1]
  curvas:
    - expr: "ln(x)/x"
      etiqueta: 'y = \dfrac{\ln x}{x}'
      desde: 0.05
  descripcion: "Cuando x → 0⁺, ln x → −∞ y x → 0⁺, así que ln x / x cae sin límite."
---

## Enunciado

Calcula el siguiente límite:

$$
\lim_{x \to 0^+} \frac{\ln x}{x}
$$

## Solución

1. **Dominio**: $\ln x$ solo existe para $x > 0$, así que el límite se toma por la derecha.
2. **Escribimos como producto**:

   $$
   \frac{\ln x}{x} = \ln x \cdot \frac{1}{x}
   $$

3. **Comportamiento de cada factor** cuando $x \to 0^+$:

   $$
   \ln x \to -\infty, \qquad \frac{1}{x} \to +\infty
   $$

4. **Producto**: $(-\infty) \cdot (+\infty) = -\infty$. No es indeterminación: ambos factores crecen en valor absoluto y el signo del producto es negativo.

**Resultado final:** $\displaystyle \lim_{x \to 0^+} \frac{\ln x}{x} = -\infty$
