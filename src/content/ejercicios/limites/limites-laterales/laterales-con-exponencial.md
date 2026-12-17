---
titulo: "Límites laterales con una exponencial de 1/x"
tema: "limites"
seccion: "limites-laterales"
dificultad: "avanzado"
metodo: "Comportamiento lateral de e^(1/x)"
orden: 9
grafica:
  ubicacion: "solucion"
  x: [-3, 3]
  y: [-0.5, 1.5]
  curvas:
    - expr: "1/(1 + e^(1/x))"
      etiqueta: 'f(x) = \dfrac{1}{1 + e^{1/x}}'
      desde: -3
      hasta: -0.001
    - expr: "1/(1 + e^(1/x))"
      estilo: "principal"
      desde: 0.001
      hasta: 3
  puntos:
    - x: 0
      y: 1
      abierto: true
    - x: 0
      y: 0
      abierto: true
  descripcion: "f(x) = 1/(1 + e^(1/x)) se acerca a 1 por la izquierda de 0 y a 0 por la derecha: los límites laterales son distintos."
---

## Enunciado

Calcula los límites laterales en $x = 0$ de

$$
f(x) = \frac{1}{1 + e^{1/x}}
$$

y determina si existe $\displaystyle \lim_{x \to 0} f(x)$.

## Solución

1. **Clave**: todo depende del exponente $\frac{1}{x}$, cuyo signo cambia en $x = 0$.
2. **Comportamiento a cada lado**:

   | Lado | $\frac{1}{x}$ | $e^{1/x}$ | $1 + e^{1/x}$ | $f(x)$ |
   | --- | --- | --- | --- | --- |
   | $x \to 0^+$ | $\to +\infty$ | $\to +\infty$ | $\to +\infty$ | $\to 0$ |
   | $x \to 0^-$ | $\to -\infty$ | $\to 0$ | $\to 1$ | $\to 1$ |

3. **Límites usados**: $\lim_{t \to +\infty} e^{t} = +\infty$ y $\lim_{t \to -\infty} e^{t} = 0$.
4. **Comparamos**: $1 \neq 0$, así que el límite bilateral no existe.

**Resultado final:** $\displaystyle \lim_{x \to 0^-} f(x) = 1$, $\displaystyle \lim_{x \to 0^+} f(x) = 0$; el límite en $x = 0$ no existe.
