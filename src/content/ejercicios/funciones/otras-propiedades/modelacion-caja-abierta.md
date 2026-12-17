---
titulo: "Modelación: volumen de una caja abierta"
tema: "funciones"
seccion: "otras-propiedades"
dificultad: "intermedio"
metodo: "Modelación geométrica y dominio con sentido físico"
orden: 10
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

De una lámina cuadrada de $20$ cm de lado se recortan cuadrados de lado $x$ en las cuatro esquinas y se doblan los bordes para formar una caja sin tapa. Expresa el volumen $V$ en función de $x$, con su dominio, y calcula $V(2)$.

## Solución

1. **Medidas de la caja**: al recortar $x$ en cada esquina, la base queda de lado $20 - 2x$ y la altura es $x$.
2. **Volumen** = área de la base × altura:

   $$
   V(x) = (20 - 2x)^2 \cdot x = x(20 - 2x)^2
   $$

3. **Dominio con sentido físico**: dos condiciones:

   $$
   x > 0 \ \text{(altura)}, \qquad 20 - 2x > 0 \implies x < 10 \ \text{(lado de la base)}
   $$

   Entonces $0 < x < 10$.
4. **Evaluamos** en $x = 2$:

   $$
   V(2) = 2(20 - 4)^2 = 2 \cdot 256 = 512 \ \text{cm}^3
   $$

**Resultado final:** $V(x) = x(20 - 2x)^2$, con dominio $(0, 10)$; $V(2) = 512$ cm³.
