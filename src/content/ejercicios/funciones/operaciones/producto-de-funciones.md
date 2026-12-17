---
titulo: "Producto de funciones: el dominio no se simplifica"
tema: "funciones"
seccion: "operaciones"
dificultad: "intermedio"
metodo: "Producto de funciones y dominio de la intersección"
orden: 2
---

## Enunciado

Sean $f(x) = x^2 - 4$ y $g(x) = \dfrac{1}{x + 2}$. Halla $(f \cdot g)(x)$ simplificada y su dominio.

## Solución

1. **Dominio primero** (antes de simplificar):

   $$
   \operatorname{Dom}(f \cdot g) = \operatorname{Dom} f \cap \operatorname{Dom} g = \mathbb{R} \cap \left(\mathbb{R} \setminus \{-2\}\right) = \mathbb{R} \setminus \{-2\}
   $$

2. **Multiplicamos** y factorizamos la diferencia de cuadrados:

   $$
   (f \cdot g)(x) = \left(x^2 - 4\right) \cdot \frac{1}{x + 2} = \frac{(x - 2)(x + 2)}{x + 2}
   $$

3. **Simplificamos** para $x \neq -2$:

   $$
   (f \cdot g)(x) = x - 2
   $$

4. **Cuidado**: aunque $x - 2$ tiene sentido en $x = -2$, la función $g(-2)$ no existe, así que $(f \cdot g)(-2)$ tampoco. El dominio no cambia al simplificar.

**Resultado final:** $(f \cdot g)(x) = x - 2$, con dominio $\mathbb{R} \setminus \{-2\}$.
