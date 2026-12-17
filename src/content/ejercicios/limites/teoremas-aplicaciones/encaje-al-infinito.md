---
titulo: "Teorema del encaje cuando x tiende a infinito"
tema: "limites"
seccion: "teoremas-aplicaciones"
dificultad: "basico"
metodo: "Teorema del encaje"
orden: 2
grafica:
  ubicacion: "solucion"
  x: [0, 30]
  y: [-0.5, 3]
  curvas:
    - expr: "(2 + sen(x))/x"
      etiqueta: 'y = \dfrac{2 + \operatorname{sen} x}{x}'
      desde: 0.6
    - expr: "1/x"
      etiqueta: 'y = \dfrac{1}{x},\ \dfrac{3}{x}'
      estilo: "referencia"
      desde: 0.3
    - expr: "3/x"
      estilo: "referencia"
      desde: 1
  descripcion: "(2 + sen x)/x queda entre 1/x y 3/x (punteadas); ambas cotas tienden a 0, y la función también."
---

## Enunciado

Calcula el siguiente límite:

$$
\lim_{x \to \infty} \frac{2 + \operatorname{sen} x}{x}
$$

## Solución

1. **Problema**: el numerador oscila (no tiene límite), pero está acotado.
2. **Acotamos** el numerador: de $-1 \le \operatorname{sen} x \le 1$, sumando $2$,

   $$
   1 \le 2 + \operatorname{sen} x \le 3
   $$

3. **Dividimos** entre $x > 0$ (no cambia el sentido):

   $$
   \frac{1}{x} \le \frac{2 + \operatorname{sen} x}{x} \le \frac{3}{x}
   $$

4. **Límite de las cotas**: $\frac{1}{x} \to 0$ y $\frac{3}{x} \to 0$ cuando $x \to \infty$.
5. **Teorema del encaje**: el límite es $0$.

**Resultado final:** $\displaystyle \lim_{x \to \infty} \frac{2 + \operatorname{sen} x}{x} = 0$
