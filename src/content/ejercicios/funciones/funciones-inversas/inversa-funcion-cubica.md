---
titulo: "Inversa de una función cúbica"
tema: "funciones"
seccion: "funciones-inversas"
dificultad: "basico"
metodo: "Inyectividad algebraica y raíz cúbica"
orden: 9
---

## Enunciado

Demuestra que $f(x) = x^3 + 1$ es inyectiva y halla su inversa.

## Solución

1. **Inyectividad**: si $f(a) = f(b)$, entonces

   $$
   a^3 + 1 = b^3 + 1 \implies a^3 = b^3 \implies a = b
   $$

   porque la raíz cúbica de un real es única.
2. **Despejamos**:

   $$
   y = x^3 + 1 \implies x^3 = y - 1 \implies x = \sqrt[3]{y - 1}
   $$

   Vale para todo $y \in \mathbb{R}$, porque la raíz cúbica está definida en todos los reales.
3. **Intercambiamos** variables: $f^{-1}(x) = \sqrt[3]{x - 1}$, con dominio $\mathbb{R}$.
4. **Verificación**:

   $$
   f\left(\sqrt[3]{x - 1}\right) = \left(\sqrt[3]{x - 1}\right)^3 + 1 = (x - 1) + 1 = x
   $$

**Resultado final:** $f^{-1}(x) = \sqrt[3]{x - 1}$
