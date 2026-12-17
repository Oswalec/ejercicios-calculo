---
titulo: "Concavidad de x·eˣ"
tema: "aplicaciones-derivada"
seccion: "concavidad"
dificultad: "intermedio"
metodo: "Signo de la segunda derivada"
orden: 3
grafica:
  ubicacion: "solucion"
  x: [-6, 1.5]
  y: [-0.6, 1.5]
  curvas:
    - expr: "x e^x"
      etiqueta: 'f(x) = xe^{x}'
  puntos:
    - x: -2
      y: -0.2707
      etiqueta: 'inflexión'
    - x: -1
      y: -0.3679
      etiqueta: 'mín'
  descripcion: "f(x) = x eˣ es cóncava hacia abajo antes de x = −2 y hacia arriba después; la inflexión está en (−2, −2/e²)."
---

## Enunciado

Estudia la concavidad de $f(x) = xe^{x}$ y halla su punto de inflexión.

## Solución

1. Primera derivada, con la regla del producto:

   $$
   f'(x) = e^{x} + xe^{x} = e^{x}(1 + x)
   $$

2. Segunda derivada, otra vez con la regla del producto:

   $$
   f''(x) = e^{x}(1 + x) + e^{x} \cdot 1 = e^{x}(2 + x)
   $$

3. Como $e^{x} > 0$, el signo de $f''$ es el de $x + 2$:

   | Intervalo | $x + 2$ | $f''(x)$ | Concavidad |
   | --- | --- | --- | --- |
   | $(-\infty, -2)$ | $-$ | $-$ | hacia abajo |
   | $(-2, \infty)$ | $+$ | $+$ | hacia arriba |

4. La concavidad cambia en $x = -2$, con $f(-2) = -2e^{-2} = -\frac{2}{e^2}$: ese es el punto de inflexión.

**Resultado final:** Cóncava hacia abajo en $(-\infty, -2)$ y hacia arriba en $(-2, \infty)$; inflexión en $\left(-2, -\dfrac{2}{e^2}\right)$.
