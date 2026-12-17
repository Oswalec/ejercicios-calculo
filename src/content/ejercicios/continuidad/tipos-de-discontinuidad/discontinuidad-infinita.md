---
titulo: "Discontinuidad infinita"
tema: "continuidad"
seccion: "tipos-de-discontinuidad"
dificultad: "basico"
metodo: "Límites laterales infinitos"
orden: 3
grafica:
  ubicacion: "solucion"
  x: [-1, 5]
  y: [-1, 10]
  curvas:
    - expr: "1/(x - 2)^2"
      etiqueta: 'f(x) = \dfrac{1}{(x - 2)^2}'
  descripcion: "Las dos ramas suben sin cota al acercarse a x = 2 por ambos lados: hay una asíntota vertical en x = 2."
---

## Enunciado

Clasifica la discontinuidad de $f(x) = \dfrac{1}{(x - 2)^2}$ en $x = 2$.

## Solución

1. **Clasificación** de una discontinuidad en $a$:

   | Tipo | Límites laterales |
   | --- | --- |
   | removible | iguales y finitos |
   | de salto | finitos y distintos |
   | infinita | al menos uno infinito |
   | oscilatoria | no existen (la función oscila) |

2. **Valor**: $f(2)$ no está definido (el denominador se anula).
3. **Límites laterales**: $(x - 2)^2 > 0$ a ambos lados y tiende a $0$, con numerador $1$:

   $$
   \lim_{x \to 2^-} f(x) = \lim_{x \to 2^+} f(x) = +\infty
   $$

4. **Tipo**: **infinita** (esencial); $x = 2$ es una asíntota vertical.
5. No es removible: $f(x)$ no se acerca a ningún número $L$.

**Resultado final:** Discontinuidad infinita en $x = 2$ (asíntota vertical).
