---
titulo: "Aplicación: un impuesto por tramos continuo"
tema: "continuidad"
seccion: "continuidad-uniforme-aplicaciones"
dificultad: "basico"
metodo: "Continuidad en el cambio de tramo"
orden: 10
grafica:
  ubicacion: "solucion"
  x: [0, 10000]
  y: [0, 1400]
  curvas:
    - expr: "0.08x"
      etiqueta: 'I(x)'
      desde: 0
      hasta: 5000
    - expr: "400 + 0.14(x - 5000)"
      estilo: "principal"
      desde: 5000
      hasta: 10000
  puntos:
    - x: 5000
      y: 400
      etiqueta: '(5000, 400)'
    - x: 8000
      y: 820
      etiqueta: '(8000, 820)'
  descripcion: "Los dos tramos del impuesto se unen en (5000, 400), sin salto; para un ingreso de 8000 el impuesto es 820."
---

## Enunciado

Un impuesto sobre ingresos $x$ (soles) se calcula como

$$
I(x) = \begin{cases} 0.08x, & 0 \le x \le 5000 \\ 400 + 0.14(x - 5000), & x > 5000 \end{cases}
$$

Verifica que es continuo en $x = 5000$ y calcula el impuesto para un ingreso de S/ 8000.

## Solución

1. **Continuidad en el punto de cambio** $a$: hay que comprobar que coinciden el valor, el límite por la izquierda y el límite por la derecha.
2. **En $x = 5000$**:

   $$
   I(5000) = 0.08 \cdot 5000 = 400, \qquad \lim_{x \to 5000^+} \left[400 + 0.14(x - 5000)\right] = 400
   $$

   El límite por la izquierda también es $400$: es continuo.
3. **Interpretación**: ganar un sol más no dispara el impuesto; la tasa mayor solo se aplica al excedente sobre $5000$.
4. **Ingreso de S/ 8000** ($> 5000$, segundo tramo):

   $$
   I(8000) = 400 + 0.14(8000 - 5000) = 400 + 420 = 820
   $$

**Resultado final:** $I$ es continua en $x = 5000$; el impuesto sobre S/ 8000 es S/ 820.
