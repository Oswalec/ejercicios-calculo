---
titulo: "Límites laterales con valor absoluto"
tema: "limites"
seccion: "limites-laterales"
dificultad: "intermedio"
metodo: "Cálculo de límites laterales"
orden: 1
grafica:
  ubicacion: "solucion"
  x: [-3, 3]
  y: [-2, 2]
  curvas:
    - expr: "-1"
      etiqueta: 'y = \dfrac{|x|}{x}'
      desde: -3
      hasta: 0
    - expr: "1"
      estilo: "principal"
      desde: 0
      hasta: 3
  puntos:
    - x: 0
      y: -1
      abierto: true
    - x: 0
      y: 1
      abierto: true
  descripcion: "|x|/x vale −1 para x < 0 y 1 para x > 0; en x = 0 no está definida y los límites laterales son distintos."
---

## Enunciado

Determina si existe el siguiente límite:

$$
\lim_{x \to 0} \frac{|x|}{x}
$$

## Solución

1. **Por qué laterales**: $|x| = x$ si $x \ge 0$ y $|x| = -x$ si $x < 0$. La definición cambia en $0$, así que estudiamos cada lado.
2. **Por la derecha** ($x > 0$):

   $$
   \frac{|x|}{x} = \frac{x}{x} = 1 \implies \lim_{x \to 0^+} \frac{|x|}{x} = 1
   $$

3. **Por la izquierda** ($x < 0$):

   $$
   \frac{|x|}{x} = \frac{-x}{x} = -1 \implies \lim_{x \to 0^-} \frac{|x|}{x} = -1
   $$

4. **Criterio**: el límite existe solo si los laterales coinciden. Como $-1 \neq 1$, no existe (la gráfica salta de $-1$ a $1$).

**Resultado final:** El límite no existe: $\displaystyle \lim_{x \to 0^-} \frac{|x|}{x} = -1$ y $\displaystyle \lim_{x \to 0^+} \frac{|x|}{x} = 1$
