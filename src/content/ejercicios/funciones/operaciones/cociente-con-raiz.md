---
titulo: "Dominio del cociente de una raíz entre un polinomio"
tema: "funciones"
seccion: "operaciones"
dificultad: "intermedio"
metodo: "Dom(f/g) = Dom f ∩ Dom g sin los ceros de g"
orden: 3
---

## Enunciado

Sean $f(x) = \sqrt{x}$ y $g(x) = x^2 - 9$. Halla $\left(\dfrac{f}{g}\right)(x)$ y su dominio.

## Solución

1. **Definición** del cociente:

   $$
   \left(\frac{f}{g}\right)(x) = \frac{f(x)}{g(x)} = \frac{\sqrt{x}}{x^2 - 9}
   $$

2. **Dominio del cociente**: la intersección de los dominios **sin** los ceros del denominador:

   $$
   \operatorname{Dom}\left(\frac{f}{g}\right) = \left(\operatorname{Dom} f \cap \operatorname{Dom} g\right) \setminus \{x : g(x) = 0\}
   $$

3. **Datos**: $\operatorname{Dom} f = [0, \infty)$, $\operatorname{Dom} g = \mathbb{R}$, y $g(x) = 0$ si $x = \pm 3$.
4. **Resultado**: de $[0, \infty)$ quitamos el $3$. El $-3$ ya estaba fuera del intervalo.

**Resultado final:** $\left(\dfrac{f}{g}\right)(x) = \dfrac{\sqrt{x}}{x^2 - 9}$, con dominio $[0, 3) \cup (3, \infty)$.
