---
titulo: "Tubería de costo mínimo cruzando un río"
tema: "aplicaciones-derivada"
seccion: "optimizacion"
dificultad: "avanzado"
metodo: "Optimización con restricciones geométricas"
orden: 10
grafica:
  x: [-0.5, 4.5]
  y: [-1.2, 1.9]
  ejes: false
  segmentos:
    - de: [-0.5, 1]
      a: [4.5, 1]
      estilo: "referencia"
    - de: [-0.5, 0]
      a: [4.5, 0]
      estilo: "referencia"
    - de: [0, 1]
      a: [1.5, 0]
    - de: [1.5, 0]
      a: [4, 0]
      estilo: "secundaria"
    - de: [0, 1]
      a: [0, 0]
      estilo: "referencia"
  textos:
    - x: 0
      y: 1.35
      texto: "planta"
    - x: 4
      y: -0.4
      texto: "pueblo"
    - x: -0.25
      y: 0.5
      texto: "1"
    - x: 0.75
      y: -0.4
      texto: "x"
    - x: 2.75
      y: -0.4
      texto: "4 − x"
    - x: 2.8
      y: 0.5
      texto: "río"
  puntos:
    - x: 0
      y: 1
    - x: 4
      y: 0
  descripcion: "La planta está en una orilla y el pueblo en la opuesta, 4 km río abajo. La tubería cruza el río en diagonal (1 km de ancho) hasta un punto x km río abajo y sigue por tierra los 4 − x km restantes."
---

## Enunciado

Una planta está en la orilla de un río recto de $1$ km de ancho. Hay que llevar una tubería hasta un pueblo en la orilla opuesta, $4$ km río abajo. El tendido bajo el agua cuesta $5$ mil soles/km y en tierra $3$ mil soles/km. ¿Cómo se minimiza el costo?

## Solución

1. **Variable**: la tubería cruza el río en diagonal hasta un punto a $x$ km río abajo, en la otra orilla, y sigue por tierra los $4 - x$ km restantes, con $0 \le x \le 4$.
2. **Longitudes**: el tramo bajo el agua es la hipotenusa de un triángulo de catetos $1$ y $x$, es decir, $\sqrt{1 + x^2}$; el tramo por tierra mide $4 - x$.
3. **Función objetivo** (costo en miles de soles):

   $$
   C(x) = 5\sqrt{1 + x^2} + 3(4 - x)
   $$

4. **Punto crítico**:

   $$
   C'(x) = \frac{5x}{\sqrt{1 + x^2}} - 3 = 0 \implies 5x = 3\sqrt{1 + x^2}
   $$

   Elevando al cuadrado: $25x^2 = 9 + 9x^2 \implies x^2 = \frac{9}{16} \implies x = \frac{3}{4}$ (positivo).
5. **Verificación** (método del intervalo cerrado):

   | $x$ | $0$ | $\frac{3}{4}$ | $4$ |
   | --- | --- | --- | --- |
   | $C(x)$ | $17$ | $5 \cdot \frac{5}{4} + 3 \cdot \frac{13}{4} = 16$ | $5\sqrt{17} \approx 20.6$ |

6. **Respuesta**: el mínimo es $16$ mil soles, cruzando hasta $0.75$ km río abajo.

**Resultado final:** Cruzar en diagonal hasta $0.75$ km río abajo y seguir por tierra; costo mínimo de S/ 16 000.
