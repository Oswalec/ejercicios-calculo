---
titulo: "Tasa de cambio promedio e instantánea: costo marginal"
tema: "derivadas"
seccion: "aplicaciones-fisicas-diferenciales"
dificultad: "intermedio"
metodo: "Cociente de incrementos y derivada"
orden: 4
---

## Enunciado

El costo de producir $x$ unidades es $C(x) = 0.02x^2 + 5x + 300$ soles. Calcula la tasa de cambio promedio del costo entre $x = 100$ y $x = 110$, y el costo marginal $C'(100)$.

## Solución

1. **Tasa de cambio promedio** en $[100, 110]$: cociente de incrementos.

   $$
   \begin{aligned}
   C(100) &= 0.02(10\,000) + 500 + 300 = 1000 \\
   C(110) &= 0.02(12\,100) + 550 + 300 = 1092
   \end{aligned}
   $$

   $$
   \frac{C(110) - C(100)}{110 - 100} = \frac{92}{10} = 9.2 \ \text{soles por unidad}
   $$

2. **Tasa instantánea** (costo marginal): es la derivada.

   $$
   C'(x) = 0.04x + 5 \implies C'(100) = 4 + 5 = 9 \ \text{soles por unidad}
   $$

3. Interpretación: producir la unidad número $101$ cuesta aproximadamente S/ 9. El promedio en $[100, 110]$ es algo mayor porque el costo marginal crece con $x$.

**Resultado final:** Tasa promedio: S/ 9.20 por unidad; costo marginal $C'(100) = 9$ soles por unidad.
