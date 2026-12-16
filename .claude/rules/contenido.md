---
description: Formato de los ejercicios en Markdown + LaTeX
paths:
  - "src/content/**"
  - "tests/fixtures/**"
---

# Contenido de ejercicios

- Ruta: `src/content/ejercicios/<tema>/<seccion>/<slug>.md`; `<slug>` en minúsculas ASCII kebab-case, sin tildes; las carpetas son iguales a los campos `tema` y `seccion`, y la sección existe en `src/data/temas.ts`. Máximo 10 ejercicios por sección.
- Frontmatter de 6 líneas (más el bloque opcional `grafica`) `clave: valor`: `titulo` (string entre comillas dobles, único en el sitio), `tema` y `seccion` (slugs de `src/data/temas.ts`), `dificultad` (`"basico"`, `"intermedio"` o `"avanzado"`), `metodo` (string, p. ej. «Factorización»), `orden` (entero ≥ 1 sin comillas, único en la sección). Ninguna clave extra.
- Criterios del docente: notación correcta, dominios y soluciones comprobados, métodos formales; sin equivalencias asintóticas (~), sin argumentos heurísticos ni aproximaciones innecesarias; enunciados y soluciones originales. Sin TIP DE EXAMEN ni ERROR COMÚN.
- Gráfica opcional: bloque `grafica:` en el frontmatter (después de `orden`), dibujado como SVG exacto desde la fórmula por `src/lib/grafica.mjs`. Campos: `x: [mín, máx]`, `y: [mín, máx]`, `descripcion` (obligatoria, texto para lectores de pantalla), `ubicacion` (`"enunciado"` por defecto, o `"solucion"` si la gráfica revela la respuesta), `curvas` (`expr` con sintaxis `2x^2 - 3`, `sen(x)`, `sqrt(x)`, `abs(x)`, `ln(x)`, `e^x`; `etiqueta` en LaTeX entre comillas simples; `estilo` `principal`/`secundaria`/`referencia`; `desde`/`hasta` opcionales; `muestras` opcional, hasta 5000, para curvas que oscilan rápido como `sen(1/x)`) y `puntos` (`{ x, y, etiqueta, abierto }`; `abierto: true` dibuja un hueco). Además: `regiones` (`{ arriba, abajo, desde, hasta, estilo }`, área sombreada entre dos fórmulas; `abajo` por defecto `0`) para áreas, sólidos de revolución y sumas de Riemann; `segmentos` (`{ de: [x, y], a: [x, y], estilo }`) y `textos` (`{ x, y, texto }`) para esquemas; `ejes: false` quita cuadrícula y ejes (escalera, cono, sombra, caja), con rangos proporcionales (alto del rango y ≈ 0.62 × ancho del rango x) para no deformar la figura. Debe haber al menos una curva o un segmento. Para ejercicios de **dominio** usa `tipo: "recta"` (src/lib/recta.mjs): recta numérica con `x`, `marcas` (números o `{ x, texto }`, con guías punteadas), y `filas` (`etiqueta` en texto plano, `tramos` `{ desde, hasta, cerrado: [bool, bool] }` donde omitir `desde`/`hasta` significa ±∞, `excluye` para huecos, `signos` `{ x, texto }` para tablas de signos y `resultado: true` en la fila del dominio); una fila por condición y la última, la intersección. Úsala solo cuando aporte. Nunca imágenes generadas por IA.
- Cuerpo: `## Enunciado` → enunciado; `## Solución` → pasos numerados `1.` `2.` …; última línea `**Resultado final:** …`. El plugin `rehype-solucion` hace fallar el build si falta alguno de los dos encabezados.
- Fórmulas en bloque con `$$` en líneas propias; en línea con `$…$`. Seno: `\operatorname{sen}`. Nada de letras con tilde dentro de `$…$`; usa `\text{…}`. Ningún `$` fuera de matemáticas.
- Renombrar un archivo publicado rompe su URL permanente: no lo hagas sin el visto bueno del docente.
- `tests/fixtures/ejercicio-invalido.md` es inválido a propósito (`dificultad: "facil"`): no lo corrijas.
