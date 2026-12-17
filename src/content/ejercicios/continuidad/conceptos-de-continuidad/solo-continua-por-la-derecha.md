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

1. **Simplificamos** según el signo de $x$:
   - Si $x > 0$: $|x| = x$, así que $f(x) = 1$.
   - Si $x < 0$: $|x| = -x$, así que $f(x) = -1$.
2. **Comparamos con $f(0) = 1$**:

   | Lado | Límite | ¿Coincide con $f(0)$? |
   | --- | --- | --- |
   | derecha | $1$ | sí: continua por la derecha |
   | izquierda | $-1$ | no |

3. **Conclusión**: los laterales son distintos ($-1$ y $1$), así que no existe el límite y $f$ no es continua en $0$.
4. **Ningún valor de $f(0)$ la arreglaría**: es una discontinuidad de salto, no removible.

**Resultado final:** $f$ no es continua en $x = 0$; solo es continua por la derecha.
