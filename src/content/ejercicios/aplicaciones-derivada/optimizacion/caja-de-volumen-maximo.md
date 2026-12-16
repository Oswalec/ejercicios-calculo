---
titulo: "Caja abierta de volumen máximo"
tema: "aplicaciones-derivada"
seccion: "optimizacion"
dificultad: "intermedio"
metodo: "Optimización en un intervalo y primera derivada"
orden: 3
grafica:
  x: [-8, 28]
  y: [-1.6, 20.8]
  ejes: false
  segmentos:
    - de: [4, 0]
      a: [16, 0]
      estilo: "principal"
    - de: [16, 0]
      a: [16, 4]
      estilo: "principal"
    - de: [16, 4]
      a: [20, 4]
      estilo: "principal"
    - de: [20, 4]
      a: [20, 16]
      estilo: "principal"
    - de: [20, 16]
      a: [16, 16]
      estilo: "principal"
    - de: [16, 16]
      a: [16, 20]
      estilo: "principal"
    - de: [16, 20]
      a: [4, 20]
      estilo: "principal"
    - de: [4, 20]
      a: [4, 16]
      estilo: "principal"
    - de: [4, 16]
      a: [0, 16]
      estilo: "principal"
    - de: [0, 16]
      a: [0, 4]
      estilo: "principal"
    - de: [0, 4]
      a: [4, 4]
      estilo: "principal"
    - de: [4, 4]
      a: [4, 0]
      estilo: "principal"
    - de: [0, 0]
      a: [4, 0]
      estilo: "referencia"
    - de: [0, 0]
      a: [0, 4]
      estilo: "referencia"
    - de: [16, 0]
      a: [20, 0]
      estilo: "referencia"
    - de: [20, 0]
      a: [20, 4]
      estilo: "referencia"
    - de: [20, 16]
      a: [20, 20]
      estilo: "referencia"
    - de: [20, 20]
      a: [16, 20]
      estilo: "referencia"
    - de: [4, 20]
      a: [0, 20]
      estilo: "referencia"
    - de: [0, 20]
      a: [0, 16]
      estilo: "referencia"
    - de: [4, 4]
      a: [16, 4]
      estilo: "referencia"
    - de: [16, 4]
      a: [16, 16]
      estilo: "referencia"
    - de: [16, 16]
      a: [4, 16]
      estilo: "referencia"
    - de: [4, 16]
      a: [4, 4]
      estilo: "referencia"
  textos:
    - x: 2
      y: -1
      texto: "x"
    - x: -1
      y: 2
      texto: "x"
    - x: 10
      y: 10
      texto: "20 − 2x"
    - x: -4
      y: 10
      texto: "20 cm"
  descripcion: "Lámina cuadrada de 20 cm: se recortan cuadrados de lado x en las cuatro esquinas (líneas punteadas) y se doblan las solapas por los pliegues; la base de la caja mide 20 − 2x por lado y la altura es x."
---

## Enunciado

De una lámina cuadrada de $20$ cm de lado se recortan cuadrados de lado $x$ en las esquinas para formar una caja sin tapa. ¿Qué valor de $x$ maximiza el volumen?

## Solución

1. Volumen: $V(x) = x(20 - 2x)^2$, con $0 < x < 10$.
2. Derivamos con la regla del producto: $V'(x) = (20 - 2x)^2 + x \cdot 2(20 - 2x)(-2) = (20 - 2x)(20 - 6x)$.
3. En $(0, 10)$, $V'(x) = 0$ solo si $20 - 6x = 0$, es decir, $x = \frac{10}{3}$. $V'$ es positiva antes y negativa después: máximo.
4. $V\left(\frac{10}{3}\right) = \frac{10}{3}\left(\frac{40}{3}\right)^2 = \frac{16000}{27} \approx 592.6$ cm³.

**Resultado final:** $x = \dfrac{10}{3} \approx 3.33$ cm, con volumen máximo $\dfrac{16000}{27} \approx 592.6$ cm³.
