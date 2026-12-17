---
titulo: "Período fundamental de un coseno"
tema: "funciones"
seccion: "otras-propiedades"
dificultad: "basico"
metodo: "Período de cos(bx) = 2π/|b|"
orden: 2
grafica:
  ubicacion: "solucion"
  x: [-1, 13]
  y: [-1.5, 1.5]
  curvas:
    - expr: "cos(pi x/3)"
      etiqueta: 'f(x) = \cos\left(\tfrac{\pi x}{3}\right)'
  puntos:
    - x: 0
      y: 1
      etiqueta: '(0, 1)'
    - x: 6
      y: 1
      etiqueta: '(6, 1)'
    - x: 12
      y: 1
      etiqueta: '(12, 1)'
  descripcion: "cos(πx/3) completa una oscilación entre x = 0 y x = 6 y luego se repite: el período es 6."
---

## Enunciado

Halla el período fundamental de

$$
f(x) = \cos\left(\frac{\pi x}{3}\right)
$$

## Solución

1. **Fórmula**: el coseno tiene período fundamental $2\pi$, y para $\cos(bx)$ con $b \neq 0$:

   $$
   T = \frac{2\pi}{|b|}
   $$

2. **Identificamos** $b = \frac{\pi}{3}$ y calculamos:

   $$
   T = \frac{2\pi}{\pi/3} = 2\pi \cdot \frac{3}{\pi} = 6
   $$

3. **Verificación**:

   $$
   f(x + 6) = \cos\left(\frac{\pi(x + 6)}{3}\right) = \cos\left(\frac{\pi x}{3} + 2\pi\right) = \cos\left(\frac{\pi x}{3}\right) = f(x)
   $$

**Resultado final:** El período fundamental es $T = 6$.
