---
titulo: "Dos primitivas que parecen distintas"
tema: "integrales"
seccion: "fundamentos"
dificultad: "intermedio"
metodo: "Primitivas de una misma función difieren en una constante"
orden: 5
grafica:
  ubicacion: "solucion"
  x: [-0.5, 6.5]
  y: [-1.5, 1.5]
  curvas:
    - expr: "sen(x)^2"
      etiqueta: 'F(x) = \operatorname{sen}^2 x'
    - expr: "-cos(x)^2"
      etiqueta: 'G(x) = -\cos^2 x'
  descripcion: "F y G tienen la misma forma: G es F desplazada 1 unidad hacia abajo, porque F − G = sen²x + cos²x = 1. Por eso sus derivadas coinciden."
---

## Enunciado

Muestra que $F(x) = \operatorname{sen}^2 x$ y $G(x) = -\cos^2 x$ son ambas primitivas de $f(x) = 2\operatorname{sen} x\cos x$, y explica por qué no hay contradicción.

## Solución

1. Derivamos $F(x) = \operatorname{sen}^2 x$ con la regla de la cadena:

   $$
   F'(x) = 2\operatorname{sen} x \cdot \cos x
   $$

2. Derivamos $G(x) = -\cos^2 x$:

   $$
   G'(x) = -2\cos x \cdot (-\operatorname{sen} x) = 2\operatorname{sen} x\cos x
   $$

3. Ambas derivadas son iguales a $f(x)$: las dos son primitivas de $f$.
4. Teorema: dos primitivas de la misma función en un intervalo difieren en una constante. Lo comprobamos con la identidad pitagórica:

   $$
   F(x) - G(x) = \operatorname{sen}^2 x + \cos^2 x = 1
   $$

5. La gráfica de $F$ es la de $G$ subida $1$ unidad. No hay contradicción: la constante $C$ de la integral indefinida absorbe esa diferencia.

**Resultado final:** $F' = G' = f$ y $F - G = 1$: ambas son primitivas válidas.
