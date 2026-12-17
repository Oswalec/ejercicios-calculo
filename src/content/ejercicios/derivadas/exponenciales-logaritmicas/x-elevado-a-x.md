---
titulo: "Derivada de x elevado a x"
tema: "derivadas"
seccion: "exponenciales-logaritmicas"
dificultad: "intermedio"
metodo: "Derivación logarítmica para base y exponente variables"
orden: 10
---

## Enunciado

Deriva $f(x) = x^{x}$, para $x > 0$.

## Solución

1. En $x^{x}$ varían la base y el exponente, así que no sirve la regla de la potencia (exponente fijo) ni la de la exponencial (base fija). Usamos **derivación logarítmica**.
2. Tomamos logaritmo natural (válido porque $x^{x} > 0$) y bajamos el exponente:

   $$
   \ln f(x) = \ln x^{x} = x\ln x
   $$

3. Derivamos ambos lados. A la izquierda, por la cadena; a la derecha, por la regla del producto:

   $$
   \frac{f'(x)}{f(x)} = 1 \cdot \ln x + x \cdot \frac{1}{x} = \ln x + 1
   $$

4. Despejamos multiplicando por $f(x) = x^{x}$:

   $$
   f'(x) = x^{x}(\ln x + 1)
   $$

**Resultado final:** $f'(x) = x^{x}(\ln x + 1)$
