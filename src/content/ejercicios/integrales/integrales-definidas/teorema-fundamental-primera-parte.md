---
titulo: "Teorema fundamental del cálculo, primera parte"
tema: "integrales"
seccion: "integrales-definidas"
dificultad: "intermedio"
metodo: "TFC parte 1 y regla de la cadena"
orden: 6
---

## Enunciado

Calcula $\displaystyle \frac{d}{dx}\int_{1}^{x^2} \sqrt{1 + t^3}\,dt$.

## Solución

1. Teorema fundamental del cálculo (primera parte): si $f$ es continua,

   $$
   \frac{d}{dx}\int_{a}^{x} f(t)\,dt = f(x)
   $$

2. Aquí el límite superior es $x^2$, no $x$. Definimos

   $$
   F(u) = \int_{1}^{u} \sqrt{1 + t^3}\,dt
   $$

   de modo que la expresión pedida es $F\left(x^2\right)$ y, por el teorema, $F'(u) = \sqrt{1 + u^3}$.
3. Regla de la cadena:

   $$
   \frac{d}{dx}F\left(x^2\right) = F'\left(x^2\right) \cdot \left(x^2\right)' = \sqrt{1 + \left(x^2\right)^3} \cdot 2x
   $$

4. Simplificamos: $2x\sqrt{1 + x^6}$.
5. No hizo falta calcular la integral, que no tiene primitiva elemental.

**Resultado final:** $\displaystyle \frac{d}{dx}\int_{1}^{x^2} \sqrt{1 + t^3}\,dt = 2x\sqrt{1 + x^6}$
