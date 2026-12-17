---
titulo: "Teorema del sándwich"
tema: "limites"
seccion: "teoremas-aplicaciones"
dificultad: "avanzado"
metodo: "Teorema del encaje"
orden: 1
grafica:
  ubicacion: "solucion"
  x: [-0.5, 0.5]
  y: [-0.3, 0.3]
  curvas:
    - expr: "x^2 sen(1/x)"
      muestras: 3000
      etiqueta: 'y = x^2\operatorname{sen}\left(\tfrac{1}{x}\right)'
    - expr: "x^2"
      etiqueta: 'y = \pm x^2'
      estilo: "referencia"
    - expr: "-x^2"
      estilo: "referencia"
  descripcion: "x² sen(1/x) oscila entre las parábolas y = x² e y = −x² (punteadas), que se cierran en el origen: el límite es 0."
---

## Enunciado

Calcula el siguiente límite:

$$
\lim_{x \to 0} x^2 \operatorname{sen}\left(\frac{1}{x}\right)
$$

## Solución

1. **Problema**: no se puede sustituir $x = 0$, y $\operatorname{sen}\left(\frac{1}{x}\right)$ no tiene límite en $0$ (oscila). Pero está acotado.
2. **Teorema del encaje**: si $g(x) \le f(x) \le h(x)$ cerca de $a$ y $g$ y $h$ tienden al mismo $L$, entonces $f$ también tiende a $L$.
3. **Acotamos**: para $x \neq 0$,

   $$
   -1 \le \operatorname{sen}\left(\frac{1}{x}\right) \le 1
   $$

4. **Multiplicamos** por $x^2 \ge 0$ (no cambia el sentido):

   $$
   -x^2 \le x^2\operatorname{sen}\left(\frac{1}{x}\right) \le x^2
   $$

5. **Límite de las cotas**: $-x^2 \to 0$ y $x^2 \to 0$. La función queda atrapada, así que su límite es $0$ (ver gráfica).

**Resultado final:** $\displaystyle \lim_{x \to 0} x^2 \operatorname{sen}\left(\frac{1}{x}\right) = 0$
