---
titulo: "Definición formal de límite en una función lineal"
tema: "limites"
seccion: "fundamentos"
dificultad: "intermedio"
metodo: "Definición ε-δ"
orden: 6
grafica:
  ubicacion: "solucion"
  x: [1, 3]
  y: [3, 7]
  curvas:
    - expr: "3x - 1"
      etiqueta: 'y = 3x - 1'
  regiones:
    - arriba: "5.6"
      abajo: "4.4"
      desde: 1
      hasta: 3
      estilo: "secundaria"
    - arriba: "7"
      abajo: "3"
      desde: 1.8
      hasta: 2.2
  puntos:
    - x: 2
      y: 5
      etiqueta: '(2, 5)'
  descripcion: "Con ε = 0.6 (banda horizontal alrededor de y = 5) basta δ = ε/3 = 0.2 (banda vertical alrededor de x = 2): dentro de la banda vertical, la recta y = 3x − 1 queda dentro de la horizontal."
---

## Enunciado

Demuestra, usando la definición formal ($\varepsilon$-$\delta$), que:

$$
\lim_{x \to 2} (3x - 1) = 5
$$

## Solución

1. Debemos probar que para todo $\varepsilon > 0$ existe $\delta > 0$ tal que, si $0 < |x - 2| < \delta$, entonces $|(3x - 1) - 5| < \varepsilon$.
2. Análisis previo: $|(3x - 1) - 5| = |3x - 6| = 3|x - 2|$. Queremos $3|x - 2| < \varepsilon$, es decir, $|x - 2| < \frac{\varepsilon}{3}$.
3. Elección: dado $\varepsilon > 0$, tomamos $\delta = \frac{\varepsilon}{3}$, que es positivo.
4. Verificación: si $0 < |x - 2| < \delta$, entonces $|(3x - 1) - 5| = 3|x - 2| < 3\delta = 3 \cdot \frac{\varepsilon}{3} = \varepsilon$.
5. Como $\varepsilon > 0$ fue arbitrario, se cumple la definición.

**Resultado final:** Para cada $\varepsilon > 0$ basta $\delta = \dfrac{\varepsilon}{3}$; por lo tanto $\displaystyle \lim_{x \to 2} (3x - 1) = 5$.
