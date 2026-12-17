---
titulo: "Derivada del arcoseno"
tema: "derivadas"
seccion: "trigonometricas-inversas"
dificultad: "intermedio"
metodo: "Derivación implícita e identidad pitagórica"
orden: 1
grafica:
  ubicacion: "solucion"
  x: [-1, 7]
  y: [-0.8, 4.18]
  ejes: false
  segmentos:
    - de: [0, 0]
      a: [5, 0]
    - de: [5, 0]
      a: [5, 3.5]
    - de: [0, 0]
      a: [5, 3.5]
    - de: [4.6, 0]
      a: [4.6, 0.4]
      estilo: "referencia"
    - de: [4.6, 0.4]
      a: [5, 0.4]
      estilo: "referencia"
  textos:
    - x: 2.5
      y: -0.45
      texto: "√(1 − x²)"
    - x: 5.6
      y: 1.75
      texto: "x"
    - x: 1.9
      y: 2.3
      texto: "1"
    - x: 1.1
      y: 0.3
      texto: "y"
  descripcion: "Triángulo rectángulo de referencia para y = arcsen x (sen y = x): cateto opuesto x, cateto adyacente √(1 − x²) e hipotenusa 1."
---

## Enunciado

Demuestra que $\dfrac{d}{dx}\operatorname{arcsen} x = \dfrac{1}{\sqrt{1 - x^2}}$ para $-1 < x < 1$.

## Solución

1. Escribimos la función inversa como una relación directa. Sea $y = \operatorname{arcsen} x$, con $-\frac{\pi}{2} < y < \frac{\pi}{2}$:

   $$
   \operatorname{sen} y = x
   $$

2. Derivamos implícitamente respecto de $x$ (a la izquierda, por la cadena):

   $$
   \cos y \cdot y' = 1 \implies y' = \frac{1}{\cos y}
   $$

3. Expresamos $\cos y$ en términos de $x$ con el triángulo de referencia (ver gráfica): si $\operatorname{sen} y = \frac{x}{1}$, el cateto opuesto es $x$, la hipotenusa $1$ y el cateto adyacente $\sqrt{1 - x^2}$. En $\left(-\frac{\pi}{2}, \frac{\pi}{2}\right)$ el coseno es positivo, así que

   $$
   \cos y = \sqrt{1 - \operatorname{sen}^2 y} = \sqrt{1 - x^2}
   $$

4. Sustituimos: $y' = \frac{1}{\sqrt{1 - x^2}}$.
5. En $x = \pm 1$ la derivada no existe: la gráfica del arcoseno tiene tangentes verticales.

**Resultado final:** $\dfrac{d}{dx}\operatorname{arcsen} x = \dfrac{1}{\sqrt{1 - x^2}}$
