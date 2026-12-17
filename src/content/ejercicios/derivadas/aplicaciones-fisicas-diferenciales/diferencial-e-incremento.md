---
titulo: "Diferencial frente a incremento real"
tema: "derivadas"
seccion: "aplicaciones-fisicas-diferenciales"
dificultad: "basico"
metodo: "Diferencial dy = f'(x) dx"
orden: 5
---

## Enunciado

Sea $y = x^3$. Para $x = 2$ y $dx = \Delta x = 0.01$, calcula el diferencial $dy$ y el incremento real $\Delta y$, y compáralos.

## Solución

1. **Diferencial**: aproximación del cambio usando la tangente.

   $$
   dy = f'(x)\,dx = 3x^2\,dx
   $$

   En $x = 2$ con $dx = 0.01$: $dy = 3(4)(0.01) = 0.12$.
2. **Incremento real**: cambio exacto de la función.

   $$
   \Delta y = f(2.01) - f(2) = 2.01^3 - 8 = 8.120601 - 8 = 0.120601
   $$

3. **Comparación**: el error de la aproximación es

   $$
   \Delta y - dy = 0.120601 - 0.12 = 0.000601
   $$

   mucho menor que $dx$: el diferencial es una excelente aproximación para incrementos pequeños.

**Resultado final:** $dy = 0.12$ y $\Delta y = 0.120601$; difieren en $0.000601$.
