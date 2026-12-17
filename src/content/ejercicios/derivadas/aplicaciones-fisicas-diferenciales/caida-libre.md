---
titulo: "Caída libre: velocidad al llegar al suelo"
tema: "derivadas"
seccion: "aplicaciones-fisicas-diferenciales"
dificultad: "intermedio"
metodo: "Velocidad instantánea como derivada de la altura"
orden: 3
grafica:
  x: [-0.4, 4.6]
  y: [-8, 90]
  curvas:
    - expr: "80 - 4.9x^2"
      etiqueta: 's(t) = 80 - 4.9t^2'
      desde: 0
      hasta: 4.04061
  puntos:
    - x: 0
      y: 80
      etiqueta: '(0, 80)'
    - x: 4.0406
      y: 0
      etiqueta: 't ≈ 4.04'
  descripcion: "Altura s(t) = 80 − 4.9t² de la piedra: parte de 80 m y llega al suelo a los 4.04 s; la curva se vuelve más empinada porque la rapidez aumenta."
---

## Enunciado

Se deja caer una piedra desde $80$ m de altura. Su altura es $s(t) = 80 - 4.9t^2$ metros. ¿Cuándo llega al suelo y con qué velocidad?

## Solución

1. **Momento del impacto**: la piedra llega al suelo cuando la altura es $0$:

   $$
   80 - 4.9t^2 = 0 \implies t^2 = \frac{80}{4.9} \implies t = \sqrt{\frac{80}{4.9}} \approx 4.04 \ \text{s}
   $$

   (tomamos la raíz positiva, porque $t \ge 0$).
2. **Velocidad**: es la derivada de la posición:

   $$
   v(t) = s'(t) = -9.8t \ \text{m/s}
   $$

   El signo negativo indica que la altura disminuye.
3. **Velocidad en el impacto**:

   $$
   v(4.04) \approx -9.8 \cdot 4.04 \approx -39.6 \ \text{m/s}
   $$

4. La rapidez (valor absoluto de la velocidad) es de unos $39.6$ m/s, es decir, unos $143$ km/h.

**Resultado final:** Llega al suelo a los $t \approx 4.04$ s con velocidad $v \approx -39.6$ m/s.
