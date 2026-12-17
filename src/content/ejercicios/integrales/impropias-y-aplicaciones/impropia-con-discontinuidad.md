---
titulo: "Integral impropia con discontinuidad en un extremo"
tema: "integrales"
seccion: "impropias-y-aplicaciones"
dificultad: "intermedio"
metodo: "Límite lateral en el extremo de la discontinuidad"
orden: 4
grafica:
  ubicacion: "solucion"
  x: [-0.5, 3]
  y: [-0.5, 6]
  curvas:
    - expr: "1/sqrt(x)"
      etiqueta: 'y = \dfrac{1}{\sqrt{x}}'
      desde: 0.01
      hasta: 3
  regiones:
    - arriba: "1/sqrt(x)"
      desde: 0.0001
      hasta: 1
  puntos:
    - x: 1
      y: 1
      etiqueta: '(1, 1)'
  descripcion: "La curva y = 1/√x crece sin límite cuando x → 0⁺, pero el área sombreada entre x = 0 y x = 1 es finita: vale 2."
---

## Enunciado

Determina si converge $\displaystyle \int_{0}^{1} \frac{dx}{\sqrt{x}}$ y calcula su valor.

## Solución

1. El intervalo es finito, pero el integrando no está acotado cerca de $x = 0$: $\frac{1}{\sqrt{x}} \to +\infty$ cuando $x \to 0^+$. La integral es impropia.
2. Definición: se integra desde $a > 0$ y se toma el límite:

   $$
   \int_{0}^{1} \frac{dx}{\sqrt{x}} = \lim_{a \to 0^+}\int_{a}^{1} x^{-1/2}\,dx
   $$

3. Integral desde $a$, con la regla de la potencia ($\int x^{-1/2}\,dx = 2x^{1/2}$):

   $$
   \int_{a}^{1} x^{-1/2}\,dx = \Big[2\sqrt{x}\Big]_{a}^{1} = 2 - 2\sqrt{a}
   $$

4. Límite:

   $$
   \lim_{a \to 0^+}\left(2 - 2\sqrt{a}\right) = 2
   $$

5. El límite es finito: la integral converge y vale $2$.

**Resultado final:** Converge: $\displaystyle \int_{0}^{1} \frac{dx}{\sqrt{x}} = 2$
