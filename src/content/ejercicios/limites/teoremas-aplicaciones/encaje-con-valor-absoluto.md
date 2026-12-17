---
titulo: "Teorema del encaje con valor absoluto"
tema: "limites"
seccion: "teoremas-aplicaciones"
dificultad: "intermedio"
metodo: "Teorema del encaje en la forma |f(x)| ≤ g(x)"
orden: 3
grafica:
  ubicacion: "solucion"
  x: [-1, 1]
  y: [-1.5, 1.5]
  curvas:
    - expr: "sqrt(x^3 + x^2) sen(pi/x)"
      muestras: 3000
      etiqueta: 'y = \sqrt{x^3 + x^2}\,\operatorname{sen}\left(\tfrac{\pi}{x}\right)'
      desde: -1
      hasta: -0.03
    - expr: "sqrt(x^3 + x^2) sen(pi/x)"
      muestras: 3000
      estilo: "principal"
      desde: 0.03
      hasta: 1
    - expr: "sqrt(x^3 + x^2)"
      estilo: "referencia"
      desde: -1
      hasta: 1
    - expr: "-sqrt(x^3 + x^2)"
      estilo: "referencia"
      desde: -1
      hasta: 1
  descripcion: "La función oscila entre −√(x³ + x²) y √(x³ + x²) (punteadas), que se anulan en x = 0: el límite es 0."
---

## Enunciado

Calcula el siguiente límite:

$$
\lim_{x \to 0} \sqrt{x^3 + x^2}\,\operatorname{sen}\left(\frac{\pi}{x}\right)
$$

## Solución

1. **Dominio**: $x^3 + x^2 = x^2(x + 1) \ge 0$ para $x \ge -1$, así que cerca de $0$ (con $x \neq 0$) la función existe.
2. **Problema**: $\operatorname{sen}\left(\frac{\pi}{x}\right)$ no tiene límite en $0$, pero cumple $\left|\operatorname{sen}\left(\frac{\pi}{x}\right)\right| \le 1$.
3. **Acotamos con valor absoluto**:

   $$
   \left|\sqrt{x^3 + x^2}\,\operatorname{sen}\left(\frac{\pi}{x}\right)\right| \le \sqrt{x^3 + x^2}
   $$

   es decir,

   $$
   -\sqrt{x^3 + x^2} \le f(x) \le \sqrt{x^3 + x^2}
   $$

4. **Límite de la cota** (continuidad de la raíz):

   $$
   \lim_{x \to 0} \sqrt{x^3 + x^2} = \sqrt{0} = 0
   $$

5. **Teorema del encaje**: el límite es $0$.

**Resultado final:** $\displaystyle \lim_{x \to 0} \sqrt{x^3 + x^2}\,\operatorname{sen}\left(\frac{\pi}{x}\right) = 0$
