---
titulo: "Dominio de una función tangente"
tema: "funciones"
seccion: "dominio"
dificultad: "intermedio"
metodo: "Exclusión de los ceros del coseno"
orden: 8
grafica:
  tipo: "recta"
  ubicacion: "solucion"
  x: [-2.7, 2.7]
  marcas: [{ x: -2.356194, texto: "−3π/4" }, { x: -0.785398, texto: "−π/4" }, { x: 0.785398, texto: "π/4" }, { x: 2.356194, texto: "3π/4" }]
  filas:
    - etiqueta: "cos(2x) = 0 en x = π/4 + kπ/2"
      signos:
          - { x: -2.356194, texto: "×" }
          - { x: -0.785398, texto: "×" }
          - { x: 0.785398, texto: "×" }
          - { x: 2.356194, texto: "×" }
    - etiqueta: "Dom f"
      resultado: true
      tramos:
          - {}
      excluye: [-2.356194, -0.785398, 0.785398, 2.356194]
  descripcion: "Recta numérica (tramo de −2.7 a 2.7): la tangente de 2x no existe donde cos(2x) = 0, es decir, en π/4 + kπ/2; el dominio es la recta sin esos puntos, que se repiten cada π/2."
---

## Enunciado

Halla el dominio de

$$
f(x) = \tan(2x)
$$

## Solución

1. **Restricción de la tangente**: $\tan u = \frac{\operatorname{sen} u}{\cos u}$ existe cuando $\cos u \neq 0$, es decir,

   $$
   u \neq \frac{\pi}{2} + k\pi, \qquad k \in \mathbb{Z}
   $$

2. **Aplicamos** con $u = 2x$:

   $$
   2x \neq \frac{\pi}{2} + k\pi
   $$

3. **Dividimos** entre $2$:

   $$
   x \neq \frac{\pi}{4} + \frac{k\pi}{2}, \qquad k \in \mathbb{Z}
   $$

4. **Comprobación**: con $k = 0$, $x = \frac{\pi}{4}$ da $\tan\frac{\pi}{2}$, que no existe. Los puntos excluidos están separados por $\frac{\pi}{2}$, que es el periodo de $\tan(2x)$.

**Resultado final:** $\operatorname{Dom} f = \left\{x \in \mathbb{R} : x \neq \dfrac{\pi}{4} + \dfrac{k\pi}{2},\ k \in \mathbb{Z}\right\}$
