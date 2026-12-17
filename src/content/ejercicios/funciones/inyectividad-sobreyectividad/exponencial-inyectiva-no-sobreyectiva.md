---
titulo: "La exponencial: inyectiva pero no sobreyectiva en ℝ"
tema: "funciones"
seccion: "inyectividad-sobreyectividad"
dificultad: "intermedio"
metodo: "Monotonía y comparación del rango con el codominio"
orden: 4
---

## Enunciado

Clasifica $f(x) = e^{x}$ como función de $\mathbb{R}$ en $\mathbb{R}$, y luego como función de $\mathbb{R}$ en $(0, \infty)$.

## Solución

1. **Inyectividad** (no depende del codominio): si $e^{a} = e^{b}$, aplicando $\ln$ a ambos lados, $a = b$.
2. **Rango**: $e^{x}$ toma exactamente los valores de $(0, \infty)$.
3. **Comparamos** con cada codominio:

   | Codominio | ¿Sobreyectiva? | Motivo |
   | --- | --- | --- |
   | $\mathbb{R}$ | No | $-1$ no se alcanza |
   | $(0, \infty)$ | Sí | dado $y > 0$, $x = \ln y$ cumple $e^{x} = y$ |

4. **Conclusión**: con codominio $(0, \infty)$ es inyectiva y sobreyectiva, es decir, biyectiva, y su inversa es $\ln\colon (0, \infty) \to \mathbb{R}$.

**Resultado final:** De $\mathbb{R}$ en $\mathbb{R}$: inyectiva, no sobreyectiva. De $\mathbb{R}$ en $(0, \infty)$: biyectiva.
