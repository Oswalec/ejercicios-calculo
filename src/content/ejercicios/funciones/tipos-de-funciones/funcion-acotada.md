---
titulo: "Una función acotada superior e inferiormente"
tema: "funciones"
seccion: "tipos-de-funciones"
dificultad: "basico"
metodo: "Acotación algebraica"
orden: 7
---

## Enunciado

Demuestra que $f(x) = \dfrac{4}{x^2 + 1}$ es acotada y halla su valor máximo.

## Solución

1. **Definición**: $f$ es acotada si existen $m$ y $M$ con $m \le f(x) \le M$ para todo $x$ del dominio (aquí, $\mathbb{R}$).
2. **Cota inferior**: $x^2 + 1 \ge 1 > 0$, así que $f(x) = \frac{4}{x^2 + 1} > 0$.
3. **Cota superior**: como $x^2 + 1 \ge 1$, al tomar recíprocos se invierte la desigualdad:

   $$
   \frac{1}{x^2 + 1} \le 1 \implies \frac{4}{x^2 + 1} \le 4
   $$

4. **Conclusión**: $0 < f(x) \le 4$, así que $f$ es acotada.
5. **Máximo**: el valor $4$ se alcanza en $x = 0$, porque $f(0) = \frac{4}{1} = 4$.

**Resultado final:** $0 < f(x) \le 4$ para todo $x$; el máximo es $f(0) = 4$.
