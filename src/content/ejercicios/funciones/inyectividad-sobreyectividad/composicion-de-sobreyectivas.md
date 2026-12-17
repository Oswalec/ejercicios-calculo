---
titulo: "La composición de funciones sobreyectivas es sobreyectiva"
tema: "funciones"
seccion: "inyectividad-sobreyectividad"
dificultad: "avanzado"
metodo: "Demostración directa con la definición"
orden: 9
---

## Enunciado

Demuestra que si $g\colon A \to B$ y $f\colon B \to C$ son sobreyectivas, entonces $f \circ g\colon A \to C$ es sobreyectiva.

## Solución

1. **Qué hay que probar**: todo $c \in C$ tiene una preimagen en $A$ por $f \circ g$.
2. **Usamos que $f$ es sobreyectiva**: dado $c \in C$, existe $b \in B$ con

   $$
   f(b) = c
   $$

3. **Usamos que $g$ es sobreyectiva**: para ese $b$, existe $a \in A$ con

   $$
   g(a) = b
   $$

4. **Componemos**:

   $$
   (f \circ g)(a) = f(g(a)) = f(b) = c
   $$

   Así, $a$ es preimagen de $c$.
5. **Conclusión**: como $c$ era arbitrario, $f \circ g$ es sobreyectiva. Junto con el resultado para inyectivas, la composición de biyecciones es biyectiva.

**Resultado final:** Si $f$ y $g$ son sobreyectivas, $f \circ g$ es sobreyectiva.
