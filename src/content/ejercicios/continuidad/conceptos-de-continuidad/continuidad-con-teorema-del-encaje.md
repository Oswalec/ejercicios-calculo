---
titulo: "Continuidad de x sen(1/x) en el origen"
tema: "continuidad"
seccion: "conceptos-de-continuidad"
dificultad: "avanzado"
metodo: "Teorema del encaje y definición de continuidad"
orden: 8
grafica:
  ubicacion: "solucion"
  x: [-0.5, 0.5]
  y: [-0.5, 0.5]
  curvas:
    - expr: "x sen(1/x)"
      muestras: 3000
      etiqueta: 'f(x) = x\operatorname{sen}\left(\tfrac{1}{x}\right)'
      desde: -0.5
      hasta: -0.02
    - expr: "x sen(1/x)"
      muestras: 3000
      estilo: "principal"
      desde: 0.02
      hasta: 0.5
    - expr: "abs(x)"
      etiqueta: 'y = \pm|x|'
      estilo: "referencia"
    - expr: "-abs(x)"
      estilo: "referencia"
  puntos:
    - x: 0
      y: 0
      etiqueta: '(0, 0)'
  descripcion: "x sen(1/x) oscila entre −|x| y |x| (punteadas); ambas cotas valen 0 en el origen, que coincide con f(0) = 0."
---

## Enunciado

Sea

$$
f(x) = \begin{cases} x\operatorname{sen}\left(\dfrac{1}{x}\right), & x \neq 0 \\ 0, & x = 0 \end{cases}
$$

Demuestra que $f$ es continua en $x = 0$.

## Solución

1. **Definición**: $f$ es continua en $a$ si se cumplen las tres condiciones

   $$
   \text{(i) } f(a) \text{ existe}, \qquad \text{(ii) } \lim_{x \to a} f(x) \text{ existe}, \qquad \text{(iii) } \lim_{x \to a} f(x) = f(a)
   $$
2. **Condición (i)**: $f(0) = 0$.
3. **Condición (ii)**: como $\left|\operatorname{sen}\left(\frac{1}{x}\right)\right| \le 1$, para $x \neq 0$,

   $$
   |f(x)| = |x| \cdot \left|\operatorname{sen}\left(\frac{1}{x}\right)\right| \le |x| \implies -|x| \le f(x) \le |x|
   $$

   Las cotas tienden a $0$, así que por el teorema del encaje $\lim_{x \to 0} f(x) = 0$.
4. **Condición (iii)**: $\lim_{x \to 0} f(x) = 0 = f(0)$. Se cumplen las tres.

**Resultado final:** $f$ es continua en $x = 0$.
