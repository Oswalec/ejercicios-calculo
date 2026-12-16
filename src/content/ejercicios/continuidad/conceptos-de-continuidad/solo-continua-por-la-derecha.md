---
titulo: "Una función continua solo por la derecha"
tema: "continuidad"
seccion: "conceptos-de-continuidad"
dificultad: "intermedio"
metodo: "Límites laterales y continuidad lateral"
orden: 9
grafica:
  ubicacion: "solucion"
  x: [-3, 3]
  y: [-2, 2]
  curvas:
    - expr: "-1"
      etiqueta: 'f(x)'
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
      etiqueta: '(0, 1)'
  descripcion: "f vale −1 a la izquierda de 0 y 1 desde 0 en adelante (f(0) = 1, punto lleno): coincide con el límite por la derecha, no con el de la izquierda."
---

## Enunciado

Sea

$$
f(x) = \begin{cases} \dfrac{|x|}{x}, & x \neq 0 \\ 1, & x = 0 \end{cases}
$$

Estudia la continuidad de $f$ en $x = 0$.

## Solución

1. Para $x > 0$, $\frac{|x|}{x} = 1$; para $x < 0$, $\frac{|x|}{x} = -1$.
2. Por la derecha: $\displaystyle \lim_{x \to 0^+} f(x) = 1 = f(0)$. Es continua por la derecha.
3. Por la izquierda: $\displaystyle \lim_{x \to 0^-} f(x) = -1 \neq f(0)$. No es continua por la izquierda.
4. Los límites laterales son distintos ($-1$ y $1$), así que no existe el límite bilateral y $f$ no es continua en $0$. Ningún valor de $f(0)$ podría hacerla continua.

**Resultado final:** $f$ no es continua en $x = 0$; solo es continua por la derecha.
