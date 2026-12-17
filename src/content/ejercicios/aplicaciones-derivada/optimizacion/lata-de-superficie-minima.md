---
titulo: "Lata cilíndrica con la menor cantidad de material"
tema: "aplicaciones-derivada"
seccion: "optimizacion"
dificultad: "intermedio"
metodo: "Eliminación de una variable con la restricción y primera derivada"
orden: 4
grafica:
  x: [0, 13]
  y: [0, 1600]
  curvas:
    - expr: "2pi x^2 + 2000/x"
      etiqueta: 'S(r) = 2\pi r^2 + \frac{2000}{r}'
      desde: 1.3
      hasta: 12.5
  puntos:
    - x: 5.4193
      y: 553.581
      etiqueta: 'r ≈ 5.42'
  descripcion: "Superficie S(r) = 2πr² + 2000/r de la lata de un litro según su radio; el mínimo está en r ≈ 5.42 cm."
---

## Enunciado

Se quiere fabricar una lata cilíndrica cerrada de $1000$ cm³ (un litro) con la menor superficie posible. Halla el radio y la altura.

## Solución

1. **Variables**: $r$ es el radio y $h$ la altura de la lata, en cm.
2. **Restricción** (volumen fijo):

   $$
   \pi r^2h = 1000 \implies h = \frac{1000}{\pi r^2}
   $$

3. **Función objetivo** (dos tapas más el lateral), en una sola variable:

   $$
   S(r) = 2\pi r^2 + 2\pi rh = 2\pi r^2 + \frac{2000}{r}, \qquad r > 0
   $$

4. **Punto crítico**:

   $$
   S'(r) = 4\pi r - \frac{2000}{r^2} = 0 \implies r^3 = \frac{500}{\pi} \implies r = \sqrt[3]{\frac{500}{\pi}} \approx 5.42 \ \text{cm}
   $$

5. **Verificación**: $S''(r) = 4\pi + \frac{4000}{r^3} > 0$: mínimo (ver gráfica de $S$).
6. **Respuesta**: como $\pi r^3 = 500$,

   $$
   h = \frac{1000}{\pi r^2} = \frac{1000}{\pi r^3} \cdot r = 2r \approx 10.84 \ \text{cm}
   $$

   La altura óptima es igual al diámetro.

**Resultado final:** $r = \sqrt[3]{\dfrac{500}{\pi}} \approx 5.42$ cm y $h = 2r \approx 10.84$ cm.
