---
titulo: "Verificar que dos funciones son inversas"
tema: "funciones"
seccion: "funciones-inversas"
dificultad: "basico"
metodo: "Verificación mediante composición"
orden: 2
---

## Enunciado

Verifica si $f(x) = \dfrac{x - 1}{2}$ y $g(x) = 2x + 1$ son inversas una de la otra.

## Solución

1. **Criterio**: $f$ y $g$ son inversas si las **dos** composiciones dan la identidad:

   $$
   f(g(x)) = x \quad \text{y} \quad g(f(x)) = x
   $$

   Aquí ambos dominios son $\mathbb{R}$.
2. **Primera composición**:

   $$
   f(g(x)) = \frac{(2x + 1) - 1}{2} = \frac{2x}{2} = x
   $$

3. **Segunda composición**:

   $$
   g(f(x)) = 2 \cdot \frac{x - 1}{2} + 1 = (x - 1) + 1 = x
   $$

4. **Conclusión**: se cumplen ambas, así que son inversas. En general hay que verificar las dos: una sola no basta.

**Resultado final:** Sí, $f$ y $g$ son inversas: $f(g(x)) = g(f(x)) = x$.
