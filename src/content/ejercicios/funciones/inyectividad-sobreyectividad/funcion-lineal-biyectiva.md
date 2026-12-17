---
titulo: "Una función lineal biyectiva"
tema: "funciones"
seccion: "inyectividad-sobreyectividad"
dificultad: "basico"
metodo: "Definiciones de inyectividad y sobreyectividad"
orden: 1
---

## Enunciado

Demuestra que $f\colon \mathbb{R} \to \mathbb{R}$, $f(x) = 5x - 2$, es biyectiva.

## Solución

1. **Biyectiva** = inyectiva + sobreyectiva. Probamos cada propiedad por separado.
2. **Inyectiva**: supongamos $f(a) = f(b)$:

   $$
   5a - 2 = 5b - 2 \implies 5a = 5b \implies a = b
   $$

3. **Sobreyectiva**: dado cualquier $y \in \mathbb{R}$ (el codominio), buscamos $x$ con $f(x) = y$:

   $$
   5x - 2 = y \implies x = \frac{y + 2}{5} \in \mathbb{R}
   $$

4. **Comprobación** de la preimagen: $f\left(\frac{y + 2}{5}\right) = (y + 2) - 2 = y$.
5. **Conclusión**: al ser inyectiva y sobreyectiva, es biyectiva.

**Resultado final:** $f$ es biyectiva.
