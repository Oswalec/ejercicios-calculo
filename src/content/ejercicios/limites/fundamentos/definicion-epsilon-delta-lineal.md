---
titulo: "Definición formal de límite en una función lineal"
tema: "limites"
seccion: "fundamentos"
dificultad: "intermedio"
metodo: "Definición ε-δ"
orden: 9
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

1. **Lo que hay que demostrar.** Según la definición de límite:

   $$
   \begin{gathered}
   \forall\, \varepsilon > 0,\ \exists\, \delta > 0 \ \text{tal que} \\
   |(3x - 1) - 5| < \varepsilon \ \text{siempre que} \ 0 < |x - 2| < \delta.
   \end{gathered}
   $$

2. **Simplificación.** Sea $\varepsilon > 0$. Operamos dentro del valor absoluto y sacamos el factor común $3$:

   $$
   |(3x - 1) - 5| = |3x - 6| = |3(x - 2)| = 3\,|x - 2| \tag{1}
   $$

   A diferencia de una función cuadrática, aquí no queda ningún factor que dependa de $x$ por acotar: todo se expresa con $|x - 2|$, que es lo que controla $\delta$.

3. **Análisis previo.** Por $(1)$, la condición que buscamos equivale a:

   $$
   \begin{aligned}
   |(3x - 1) - 5| < \varepsilon &\iff 3\,|x - 2| < \varepsilon \\
   &\iff |x - 2| < \frac{\varepsilon}{3}
   \end{aligned} \tag{2}
   $$

4. **Elección de $\delta$.** La relación $(2)$ sugiere tomar

   $$
   \delta = \frac{\varepsilon}{3} \tag{3}
   $$

   que es positivo porque $\varepsilon > 0$.

5. **Verificación.** Si $0 < |x - 2| < \delta$, por $(1)$ y $(3)$:

   $$
   |(3x - 1) - 5| = 3\,|x - 2| < 3\delta = 3 \cdot \frac{\varepsilon}{3} = \varepsilon \tag{4}
   $$

6. **Conclusión.** Como $\varepsilon > 0$ fue arbitrario, por $(4)$:

   $$
   |(3x - 1) - 5| < \varepsilon \quad \text{siempre que} \quad 0 < |x - 2| < \delta = \frac{\varepsilon}{3}.
   $$

   Hemos demostrado que $\displaystyle \lim_{x \to 2} (3x - 1) = 5$.

**Resultado final:** Para cada $\varepsilon > 0$ basta $\delta = \dfrac{\varepsilon}{3}$; por lo tanto $\displaystyle \lim_{x \to 2} (3x - 1) = 5$.
