---
titulo: "Cuando L'Hôpital no sirve"
tema: "aplicaciones-derivada"
seccion: "regla-de-lhopital"
dificultad: "avanzado"
metodo: "Hipótesis de la regla de L'Hôpital"
orden: 10
grafica:
  ubicacion: "solucion"
  x: [0, 40]
  y: [0.4, 1.6]
  curvas:
    - expr: "(x + sen(x))/x"
      etiqueta: 'y = \frac{x + \operatorname{sen} x}{x}'
      desde: 2
    - expr: "1"
      etiqueta: 'y = 1'
      estilo: "referencia"
  descripcion: "La gráfica de (x + sen x)/x oscila alrededor de y = 1 con oscilaciones cada vez menores, y se acerca a 1 cuando x crece."
---

## Enunciado

Calcula

$$
\lim_{x \to \infty} \frac{x + \operatorname{sen} x}{x}
$$

y explica por qué la regla de L'Hôpital no permite obtenerlo.

## Solución

1. **Intento con L'Hôpital**: es una forma $\frac{\infty}{\infty}$, y el cociente de derivadas es

   $$
   \frac{1 + \cos x}{1} = 1 + \cos x
   $$

   que oscila entre $0$ y $2$ y no tiene límite.
2. **Qué dice la regla**: solo afirma que, **si** el límite de $\frac{f'}{g'}$ existe, coincide con el de $\frac{f}{g}$. Si no existe, la regla no concluye nada; no significa que el límite original no exista.
3. **Cálculo directo**, separando la fracción:

   $$
   \frac{x + \operatorname{sen} x}{x} = 1 + \frac{\operatorname{sen} x}{x}
   $$

4. **Acotamos** el segundo término: $\left\lvert \frac{\operatorname{sen} x}{x} \right\rvert \le \frac{1}{x} \to 0$, así que, por el teorema del sándwich, tiende a $0$.
5. **Resultado**: el límite es $1 + 0 = 1$.

**Resultado final:** $\displaystyle \lim_{x \to \infty} \frac{x + \operatorname{sen} x}{x} = 1$; L'Hôpital no se puede aplicar porque el límite del cociente de derivadas no existe.
