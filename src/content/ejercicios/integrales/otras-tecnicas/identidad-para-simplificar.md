---
titulo: "Una identidad para simplificar 1/(1 + cos x)"
tema: "integrales"
seccion: "otras-tecnicas"
dificultad: "intermedio"
metodo: "Multiplicar por el conjugado e identidad pitagórica"
orden: 6
---

## Enunciado

Calcula $\displaystyle \int \frac{dx}{1 + \cos x}$.

## Solución

1. Idea: multiplicamos por el conjugado $1 - \cos x$ para que aparezca $1 - \cos^2 x = \operatorname{sen}^2 x$ en el denominador:

   $$
   \frac{1}{1 + \cos x} \cdot \frac{1 - \cos x}{1 - \cos x} = \frac{1 - \cos x}{1 - \cos^2 x} = \frac{1 - \cos x}{\operatorname{sen}^2 x}
   $$

2. Separamos en dos fracciones:

   $$
   \frac{1}{\operatorname{sen}^2 x} - \frac{\cos x}{\operatorname{sen}^2 x} = \csc^2 x - \cot x\csc x
   $$

3. Ambas son inmediatas, porque $(\cot x)' = -\csc^2 x$ y $(\csc x)' = -\cot x\csc x$:

   $$
   \int \csc^2 x\,dx = -\cot x, \qquad \int \cot x\csc x\,dx = -\csc x
   $$

4. Resultado: $-\cot x + \csc x + C = \frac{1 - \cos x}{\operatorname{sen} x} + C$.
5. Con las fórmulas del ángulo mitad, $\frac{1 - \cos x}{\operatorname{sen} x} = \frac{2\operatorname{sen}^2\frac{x}{2}}{2\operatorname{sen}\frac{x}{2}\cos\frac{x}{2}} = \tan\frac{x}{2}$.

**Resultado final:** $\displaystyle \int \frac{dx}{1 + \cos x} = \csc x - \cot x + C = \tan\frac{x}{2} + C$
