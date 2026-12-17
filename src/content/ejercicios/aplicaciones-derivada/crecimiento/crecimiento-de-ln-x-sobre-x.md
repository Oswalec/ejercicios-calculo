---
titulo: "Crecimiento de ln x / x"
tema: "aplicaciones-derivada"
seccion: "crecimiento"
dificultad: "intermedio"
metodo: "Signo de la primera derivada"
orden: 7
grafica:
  ubicacion: "solucion"
  x: [0, 10]
  y: [-1, 0.6]
  curvas:
    - expr: "ln(x)/x"
      etiqueta: 'f(x) = \dfrac{\ln x}{x}'
      desde: 0.3
  puntos:
    - x: 2.7183
      y: 0.3679
      etiqueta: 'máx (e, 1/e)'
  descripcion: "f(x) = ln x / x crece hasta x = e y luego decrece; su máximo absoluto es 1/e."
---

## Enunciado

Estudia el crecimiento de $f(x) = \dfrac{\ln x}{x}$ y halla su máximo.

## Solución

1. Dominio: $x > 0$. Derivamos con la regla del cociente:

   $$
   f'(x) = \frac{\frac{1}{x} \cdot x - \ln x \cdot 1}{x^2} = \frac{1 - \ln x}{x^2}
   $$

2. Como $x^2 > 0$, el signo de $f'$ es el de $1 - \ln x$, que se anula en $\ln x = 1$, es decir, $x = e$.
3. Tabla de signos:

   | Intervalo | $1 - \ln x$ | $f'(x)$ | $f$ |
   | --- | --- | --- | --- |
   | $(0, e)$ | $+$ ($\ln x < 1$) | $+$ | crece |
   | $(e, \infty)$ | $-$ ($\ln x > 1$) | $-$ | decrece |

4. $f$ crece y luego decrece: el **máximo** está en $x = e$, con $f(e) = \frac{\ln e}{e} = \frac{1}{e}$. Es absoluto, porque es el único cambio de crecimiento.
5. Consecuencia: $\frac{\ln x}{x} \le \frac{1}{e}$ para todo $x > 0$.

**Resultado final:** Creciente en $(0, e)$ y decreciente en $(e, \infty)$; máximo absoluto $\dfrac{1}{e}$ en $x = e$.
