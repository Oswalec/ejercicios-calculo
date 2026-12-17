---
titulo: "La composición de funciones inyectivas es inyectiva"
tema: "funciones"
seccion: "inyectividad-sobreyectividad"
dificultad: "intermedio"
metodo: "Demostración directa con la definición"
orden: 8
---

## Enunciado

Demuestra que si $g\colon A \to B$ y $f\colon B \to C$ son inyectivas, entonces $f \circ g\colon A \to C$ es inyectiva.

## Solución

1. **Qué hay que probar**: si $(f \circ g)(a_1) = (f \circ g)(a_2)$, entonces $a_1 = a_2$.
2. **Partimos** de la hipótesis:

   $$
   f(g(a_1)) = f(g(a_2))
   $$

3. **Usamos que $f$ es inyectiva**: de imágenes iguales por $f$ se deduce

   $$
   g(a_1) = g(a_2)
   $$

4. **Usamos que $g$ es inyectiva**: de imágenes iguales por $g$ se deduce

   $$
   a_1 = a_2
   $$

5. **Conclusión**: imágenes iguales por $f \circ g$ implican elementos iguales, así que $f \circ g$ es inyectiva. Se «pela» la composición de afuera hacia adentro.

**Resultado final:** Si $f$ y $g$ son inyectivas, $f \circ g$ es inyectiva.
