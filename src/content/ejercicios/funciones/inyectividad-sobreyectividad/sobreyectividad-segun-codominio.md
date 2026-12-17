---
titulo: "La sobreyectividad depende del codominio"
tema: "funciones"
seccion: "inyectividad-sobreyectividad"
dificultad: "intermedio"
metodo: "Comparación del rango con el codominio"
orden: 3
---

## Enunciado

Determina si $f(x) = x^2$ es sobreyectiva en cada caso:

a) $f\colon \mathbb{R} \to \mathbb{R}$

b) $f\colon \mathbb{R} \to [0, \infty)$

## Solución

1. **Criterio**: una función es sobreyectiva si su **rango** coincide con su **codominio**.
2. **Rango** de $x^2$ con dominio $\mathbb{R}$: $x^2 \ge 0$, y cada $y \ge 0$ se alcanza en $x = \sqrt{y}$. Entonces

   $$
   \operatorname{Ran} f = [0, \infty)
   $$

3. **Comparamos** con cada codominio:

   | Caso | Codominio | Rango | ¿Coinciden? |
   | --- | --- | --- | --- |
   | a) | $\mathbb{R}$ | $[0, \infty)$ | No: $-4$ no se alcanza |
   | b) | $[0, \infty)$ | $[0, \infty)$ | Sí |

4. La misma regla puede ser sobreyectiva o no según el codominio declarado.

**Resultado final:** a) No es sobreyectiva. b) Sí es sobreyectiva.
