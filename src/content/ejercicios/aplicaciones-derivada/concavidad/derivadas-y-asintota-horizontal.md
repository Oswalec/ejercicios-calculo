---
titulo: "Derivadas y asíntota horizontal"
tema: "aplicaciones-derivada"
seccion: "concavidad"
dificultad: "intermedio"
metodo: "Asíntotas, primera y segunda derivada"
orden: 9
grafica:
  ubicacion: "solucion"
  x: [-5, 5]
  y: [-0.5, 2.5]
  curvas:
    - expr: "2x^2/(x^2 + 1)"
      etiqueta: 'f(x) = \dfrac{2x^2}{x^2 + 1}'
    - expr: "2"
      etiqueta: 'y = 2'
      estilo: "referencia"
  puntos:
    - x: 0
      y: 0
      etiqueta: 'mín'
    - x: -0.5774
      y: 0.5
    - x: 0.5774
      y: 0.5
      etiqueta: 'inflexión'
  descripcion: "f(x) = 2x²/(x² + 1) tiene mínimo en (0, 0), inflexiones en (±1/√3, 1/2) y se acerca a la asíntota y = 2 (punteada)."
---

## Enunciado

Sea $f(x) = \dfrac{2x^2}{x^2 + 1}$. Halla su asíntota horizontal, su mínimo y sus puntos de inflexión.

## Solución

1. **Asíntota horizontal**:

   $$
   \lim_{x \to \pm\infty} \frac{2x^2}{x^2 + 1} = \lim_{x \to \pm\infty} \frac{2}{1 + \frac{1}{x^2}} = 2
   $$

   Además $f(x) < 2$, porque $2x^2 < 2x^2 + 2$: la gráfica se acerca a $y = 2$ por debajo.
2. **Primera derivada** (cociente):

   $$
   f'(x) = \frac{4x\left(x^2 + 1\right) - 2x^2 \cdot 2x}{\left(x^2 + 1\right)^2} = \frac{4x}{\left(x^2 + 1\right)^2}
   $$

   Negativa para $x < 0$ y positiva para $x > 0$: **mínimo** en $(0, 0)$.
3. **Segunda derivada**:

   $$
   f''(x) = \frac{4\left(1 - 3x^2\right)}{\left(x^2 + 1\right)^3}
   $$

   El denominador es positivo; el signo lo da $1 - 3x^2$, que se anula en $x = \pm\frac{1}{\sqrt{3}}$.

   | Intervalo | $1 - 3x^2$ | Concavidad |
   | --- | --- | --- |
   | $\left(-\frac{1}{\sqrt{3}}, \frac{1}{\sqrt{3}}\right)$ | $+$ | hacia arriba |
   | $x < -\frac{1}{\sqrt{3}}$ o $x > \frac{1}{\sqrt{3}}$ | $-$ | hacia abajo |

4. **Inflexiones** en $x = \pm\frac{1}{\sqrt{3}}$, con $f = \frac{2 \cdot \frac{1}{3}}{\frac{1}{3} + 1} = \frac{2/3}{4/3} = \frac{1}{2}$.
5. La curva pasa de cóncava hacia arriba a cóncava hacia abajo al aproximarse a la asíntota.

**Resultado final:** Asíntota $y = 2$; mínimo $(0, 0)$; inflexiones en $\left(\pm\dfrac{1}{\sqrt{3}}, \dfrac{1}{2}\right)$.
