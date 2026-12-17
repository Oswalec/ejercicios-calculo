---
titulo: "Teorema de conservación del signo"
tema: "continuidad"
seccion: "teoremas-de-continuidad"
dificultad: "intermedio"
metodo: "Teorema de conservación del signo y cálculo de un δ explícito"
orden: 7
grafica:
  ubicacion: "solucion"
  x: [0.8, 2]
  y: [-1.5, 2]
  curvas:
    - expr: "x^2 - 2"
      etiqueta: 'f(x) = x^2 - 2'
  regiones:
    - arriba: "x^2 - 2"
      desde: 1.42
      hasta: 1.58
  puntos:
    - x: 1.5
      y: 0.25
      etiqueta: '(1.5, 0.25)'
  descripcion: "Como f(1.5) = 0.25 > 0, f sigue siendo positiva en todo un intervalo alrededor de 1.5; la franja sombreada es (1.42, 1.58)."
---

## Enunciado

Sea $f(x) = x^2 - 2$. Como $f(1.5) > 0$, el teorema de conservación del signo asegura que $f$ es positiva en un intervalo alrededor de $1.5$. Halla un intervalo concreto de la forma $(1.5 - \delta,\ 1.5 + \delta)$.

## Solución

1. **Teorema de conservación del signo**: si $f$ es continua en $a$ y $f(a) > 0$, existe $\delta > 0$ tal que $f(x) > 0$ para todo $x \in (a - \delta, a + \delta)$.
2. **Hipótesis**: $f$ es continua y $f(1.5) = 2.25 - 2 = 0.25 > 0$. El teorema se aplica.
3. **Dónde es positiva**: para $x > 0$,

   $$
   f(x) > 0 \iff x^2 > 2 \iff x > \sqrt{2} \approx 1.4142
   $$

4. **Elegimos $\delta$** para que el intervalo quede a la derecha de $\sqrt{2}$: la distancia de $1.5$ a $\sqrt{2}$ es $\approx 0.086$, así que sirve $\delta = 0.08$.
5. **Verificación**: el intervalo es $(1.42, 1.58)$ y todos sus puntos cumplen $x > 1.42 > \sqrt{2}$, así que $f(x) > 0$.

**Resultado final:** Por ejemplo, $f(x) > 0$ en $(1.42,\ 1.58)$ (con $\delta = 0.08$).
