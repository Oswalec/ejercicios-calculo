---
titulo: "Tercera derivada de una función trigonométrica"
tema: "derivadas"
seccion: "implicita-y-otras-tecnicas"
dificultad: "basico"
metodo: "Derivación sucesiva con la regla de la cadena"
orden: 9
---

## Enunciado

Halla $f'''(x)$ si $f(x) = \operatorname{sen}(2x)$.

## Solución

1. Derivamos tres veces. Cada vez, la regla de la cadena multiplica por la derivada del argumento $2x$, que es $2$.
2. Primera derivada:

   $$
   f'(x) = \cos(2x) \cdot 2 = 2\cos(2x)
   $$

3. Segunda derivada:

   $$
   f''(x) = 2 \cdot \left(-\operatorname{sen}(2x)\right) \cdot 2 = -4\operatorname{sen}(2x)
   $$

4. Tercera derivada:

   $$
   f'''(x) = -4\cos(2x) \cdot 2 = -8\cos(2x)
   $$

**Resultado final:** $f'''(x) = -8\cos(2x)$
