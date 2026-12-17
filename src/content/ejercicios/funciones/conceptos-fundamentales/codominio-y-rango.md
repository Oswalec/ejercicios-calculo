---
titulo: "Diferencia entre codominio y rango"
tema: "funciones"
seccion: "conceptos-fundamentales"
dificultad: "intermedio"
metodo: "Definiciones de codominio, rango y preimagen"
orden: 9
---

## Enunciado

Sea $f\colon \mathbb{R} \to \mathbb{R}$ definida por $f(x) = x^2$. Indica su codominio y su rango, y determina si $-1$ tiene preimagen.

## Solución

1. **Codominio**: es el conjunto de llegada que se declara al definir la función. En $f\colon \mathbb{R} \to \mathbb{R}$, es $\mathbb{R}$.
2. **Rango** (o imagen): es el conjunto de valores que $f$ **realmente** toma. Como $x^2 \ge 0$ para todo $x$, ningún negativo es imagen.
3. Todo $y \ge 0$ sí se alcanza, porque

   $$
   f\left(\sqrt{y}\right) = \left(\sqrt{y}\right)^2 = y
   $$

   Por lo tanto, $\operatorname{Ran} f = [0, \infty)$.
4. **Preimagen de $-1$**: habría que resolver

   $$
   x^2 = -1
   $$

   que no tiene solución real. El $-1$ está en el codominio pero **no** en el rango.

**Resultado final:** Codominio $\mathbb{R}$; rango $[0, \infty)$; $-1$ no tiene preimagen.
