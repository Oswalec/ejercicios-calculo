---
titulo: "Una forma 0·∞ que se vuelve 0/0"
tema: "aplicaciones-derivada"
seccion: "regla-de-lhopital"
dificultad: "intermedio"
metodo: "Reescritura de 0·∞ como cociente y L'Hôpital"
orden: 6
---

## Enunciado

Calcula

$$
\lim_{x \to \infty} x\operatorname{sen}\left(\frac{1}{x}\right)
$$

## Solución

1. **Forma**: $x \to \infty$ y $\operatorname{sen}\frac{1}{x} \to 0$, así que es $\infty \cdot 0$.
2. **Reescribimos como cociente**, pasando $x$ al denominador como $\frac{1}{x}$:

   $$
   x\operatorname{sen}\left(\frac{1}{x}\right) = \frac{\operatorname{sen}(1/x)}{1/x} \qquad \left(\frac{0}{0}\right)
   $$

3. **Regla de L'Hôpital**: si $\frac{f(x)}{g(x)}$ da una forma $\frac{0}{0}$ o $\frac{\infty}{\infty}$ y existe el límite de $\frac{f'(x)}{g'(x)}$, entonces

   $$
   \lim \frac{f(x)}{g(x)} = \lim \frac{f'(x)}{g'(x)}
   $$
4. **Derivadas** (regla de la cadena en el numerador):

   $$
   \frac{\cos(1/x) \cdot \left(-\frac{1}{x^2}\right)}{-\frac{1}{x^2}} = \cos\left(\frac{1}{x}\right) \xrightarrow[x \to \infty]{} \cos 0 = 1
   $$

5. **Comprobación** con el cambio $t = \frac{1}{x} \to 0^+$: el límite es $\lim_{t \to 0^+} \frac{\operatorname{sen} t}{t} = 1$.

**Resultado final:** $\displaystyle \lim_{x \to \infty} x\operatorname{sen}\left(\frac{1}{x}\right) = 1$
