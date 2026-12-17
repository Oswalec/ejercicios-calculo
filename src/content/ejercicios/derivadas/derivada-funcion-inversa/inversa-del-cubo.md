---
titulo: "Derivada de la inversa del cubo en un punto"
tema: "derivadas"
seccion: "derivada-funcion-inversa"
dificultad: "basico"
metodo: "Teorema de la función inversa"
orden: 2
---

## Enunciado

Sea $f(x) = x^3$. Calcula $\left(f^{-1}\right)'(8)$ con el teorema de la función inversa y comprueba el resultado derivando $\sqrt[3]{x}$.

## Solución

1. **Teorema de la función inversa**: si $f$ es derivable e inyectiva, $f(a) = b$ y $f'(a) \neq 0$, entonces

   $$
   \left(f^{-1}\right)'(b) = \frac{1}{f'(a)}
   $$
2. **Buscamos $a$** con $f(a) = 8$: $a^3 = 8$, así que $a = 2$.
3. **Derivada de $f$ en $a$**: $f'(x) = 3x^2$, así que $f'(2) = 12 \neq 0$.
4. **Aplicamos el teorema**:

   $$
   \left(f^{-1}\right)'(8) = \frac{1}{f'(2)} = \frac{1}{12}
   $$

5. **Comprobación**: $f^{-1}(x) = x^{1/3}$, cuya derivada es $\frac{1}{3}x^{-2/3}$. En $x = 8$: $\frac{1}{3} \cdot 8^{-2/3} = \frac{1}{3} \cdot \frac{1}{4} = \frac{1}{12}$.

**Resultado final:** $\left(f^{-1}\right)'(8) = \dfrac{1}{12}$
