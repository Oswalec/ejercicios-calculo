---
titulo: "Derivada de una exponencial por un logaritmo"
tema: "derivadas"
seccion: "exponenciales-logaritmicas"
dificultad: "intermedio"
metodo: "Regla del producto y regla de la cadena"
orden: 1
---

## Enunciado

Deriva la siguiente función, definida para $x > 0$:

$$
f(x) = e^{2x} \ln x
$$

## Solución

1. $f$ es un producto. Regla del producto:

   $$
   (uv)' = u'v + uv'
   $$

2. Identificamos y derivamos; para $u'$ usamos la cadena ($e^{2x}$ por la derivada del exponente, $2$):

   $$
   \begin{aligned}
   u &= e^{2x} & v &= \ln x \\
   u' &= 2e^{2x} & v' &= \frac{1}{x}
   \end{aligned}
   $$

3. Aplicamos la regla:

   $$
   f'(x) = 2e^{2x}\ln x + e^{2x} \cdot \frac{1}{x} = 2e^{2x}\ln x + \frac{e^{2x}}{x}
   $$

**Resultado final:** $f'(x) = 2e^{2x} \ln x + \dfrac{e^{2x}}{x}$
