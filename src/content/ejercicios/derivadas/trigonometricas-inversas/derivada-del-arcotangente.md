---
titulo: "Derivada del arcotangente"
tema: "derivadas"
seccion: "trigonometricas-inversas"
dificultad: "intermedio"
metodo: "Derivación implícita e identidad 1 + tan² = sec²"
orden: 3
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
      texto: "1"
    - x: 5.6
      y: 1.75
      texto: "x"
    - x: 1.9
      y: 2.3
      texto: "√(1 + x²)"
    - x: 1.1
      y: 0.3
      texto: "y"
  descripcion: "Triángulo rectángulo de referencia para y = arctan x (tan y = x): cateto opuesto x, cateto adyacente 1 e hipotenusa √(1 + x²)."
---

## Enunciado

Demuestra que $\dfrac{d}{dx}\arctan x = \dfrac{1}{1 + x^2}$ para todo $x$.

## Solución

1. Sea $y = \arctan x$, con $-\frac{\pi}{2} < y < \frac{\pi}{2}$. Entonces

   $$
   \tan y = x
   $$

2. Derivamos implícitamente respecto de $x$:

   $$
   \sec^2 y \cdot y' = 1 \implies y' = \frac{1}{\sec^2 y}
   $$

3. Expresamos $\sec^2 y$ en términos de $x$ con la identidad pitagórica (o con el triángulo de la gráfica: opuesto $x$, adyacente $1$, hipotenusa $\sqrt{1 + x^2}$):

   $$
   \sec^2 y = 1 + \tan^2 y = 1 + x^2
   $$

4. Sustituimos: $y' = \frac{1}{1 + x^2}$, definida para todo $x \in \mathbb{R}$.

**Resultado final:** $\dfrac{d}{dx}\arctan x = \dfrac{1}{1 + x^2}$
