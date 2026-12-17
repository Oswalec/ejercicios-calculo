---
titulo: "Límites laterales distintos en una función por partes"
tema: "limites"
seccion: "limites-laterales"
dificultad: "basico"
metodo: "Cálculo de límites laterales"
orden: 2
grafica:
  ubicacion: "solucion"
  x: [-1, 4]
  y: [-2, 12]
  curvas:
    - expr: "2x + 1"
      etiqueta: 'y = 2x + 1'
      desde: -1
      hasta: 2
    - expr: "x^2 - 1"
      etiqueta: 'y = x^2 - 1'
      desde: 2
      hasta: 4
  puntos:
    - x: 2
      y: 5
      etiqueta: '(2, 5)'
      abierto: true
    - x: 2
      y: 3
      etiqueta: '(2, 3)'
  descripcion: "En x = 2 la gráfica salta: por la izquierda se acerca a 5 (hueco) y por la derecha a 3 (punto lleno, f(2) = 3); el límite no existe."
---

## Enunciado

Sea

$$
f(x) = \begin{cases} 2x + 1, & x < 2 \\ x^2 - 1, & x \ge 2 \end{cases}
$$

Calcula los límites laterales en $x = 2$ y determina si existe $\displaystyle \lim_{x \to 2} f(x)$.

## Solución

1. **Criterio**: el límite bilateral existe si y solo si los dos laterales existen y son iguales.
2. **Por la izquierda** ($x < 2$, tramo $2x + 1$):

   $$
   \lim_{x \to 2^-} (2x + 1) = 2(2) + 1 = 5
   $$

3. **Por la derecha** ($x > 2$, tramo $x^2 - 1$):

   $$
   \lim_{x \to 2^+} \left(x^2 - 1\right) = 4 - 1 = 3
   $$

4. **Comparamos**: $5 \neq 3$, así que el límite no existe. La gráfica tiene un salto de altura $2$ en $x = 2$.

**Resultado final:** $\displaystyle \lim_{x \to 2^-} f(x) = 5$, $\displaystyle \lim_{x \to 2^+} f(x) = 3$; $\displaystyle \lim_{x \to 2} f(x)$ no existe.
