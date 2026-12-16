---
titulo: "Límites laterales con la función máximo entero"
tema: "limites"
seccion: "limites-laterales"
dificultad: "intermedio"
metodo: "Definición del máximo entero en cada lado"
orden: 5
grafica:
  ubicacion: "solucion"
  x: [-0.5, 4]
  y: [-0.5, 1.5]
  curvas:
    - expr: "x"
      etiqueta: 'f(x) = x - \lfloor x \rfloor'
      estilo: "principal"
      desde: 0
      hasta: 1
    - expr: "x - 1"
      estilo: "principal"
      desde: 1
      hasta: 2
    - expr: "x - 2"
      estilo: "principal"
      desde: 2
      hasta: 3
    - expr: "x - 3"
      estilo: "principal"
      desde: 3
      hasta: 4
  puntos:
    - x: 1
      y: 1
      abierto: true
    - x: 1
      y: 0
    - x: 2
      y: 1
      etiqueta: '(2, 1)'
      abierto: true
    - x: 2
      y: 0
      etiqueta: '(2, 0)'
    - x: 3
      y: 1
      abierto: true
    - x: 3
      y: 0
    - x: 0
      y: 0
  descripcion: "x − ⌊x⌋ sube de 0 hacia 1 en cada intervalo [n, n + 1) y vuelve a 0 en cada entero: en x = 2 el límite por la izquierda es 1 y por la derecha 0."
---

## Enunciado

Sea $\lfloor x \rfloor$ el máximo entero menor o igual que $x$. Calcula los límites laterales en $x = 2$ de

$$
f(x) = x - \lfloor x \rfloor
$$

y determina si existe $\displaystyle \lim_{x \to 2} f(x)$.

## Solución

1. El máximo entero es constante en cada intervalo $[n, n + 1)$ con $n$ entero, y salta en cada entero. Por eso en $x = 2$ hay que estudiar los dos lados.
2. Por la izquierda: si $1 \le x < 2$, entonces $\lfloor x \rfloor = 1$ y $f(x) = x - 1$. Así, $\displaystyle \lim_{x \to 2^-} f(x) = 2 - 1 = 1$.
3. Por la derecha: si $2 \le x < 3$, entonces $\lfloor x \rfloor = 2$ y $f(x) = x - 2$. Así, $\displaystyle \lim_{x \to 2^+} f(x) = 2 - 2 = 0$.
4. Como $1 \neq 0$, el límite bilateral no existe.

**Resultado final:** $\displaystyle \lim_{x \to 2^-} f(x) = 1$, $\displaystyle \lim_{x \to 2^+} f(x) = 0$; el límite en $x = 2$ no existe.
