---
titulo: "Una función que no es inyectiva ni sobreyectiva"
tema: "funciones"
seccion: "inyectividad-sobreyectividad"
dificultad: "basico"
metodo: "Contraejemplos"
orden: 7
---

## Enunciado

Demuestra que $f\colon \mathbb{R} \to \mathbb{R}$, $f(x) = |x|$, no es inyectiva ni sobreyectiva.

## Solución

1. **No inyectiva** (contraejemplo):

   $$
   f(-3) = 3 = f(3), \qquad -3 \neq 3
   $$

2. **No sobreyectiva**: el codominio es $\mathbb{R}$, pero $|x| \ge 0$ para todo $x$. Ningún negativo se alcanza; por ejemplo, $|x| = -1$ no tiene solución.
3. **Conclusión**: falla en ambas propiedades, así que tampoco es biyectiva.

**Resultado final:** $f(x) = |x|$, de $\mathbb{R}$ en $\mathbb{R}$, no es inyectiva ni sobreyectiva.
