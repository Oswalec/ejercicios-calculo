// Recta numérica por filas para ejercicios de dominio (grafica.tipo === "recta").
// Cada fila es una condición (intervalos, puntos excluidos o signos) y la fila
// marcada como `resultado` es el dominio: la intersección de las anteriores.
// Las guías punteadas en las `marcas` muestran dónde se cruzan las condiciones.

const ANCHO = 480;
const IZQ = 178; // la columna de la izquierda lleva el nombre de cada fila
const DER = 462;
const ALTO_FILA = 38;
const ARRIBA = 14;
const FLECHA = 7;

const h = (tagName, properties = {}, children = []) => ({
  type: "element",
  tagName,
  properties,
  children,
});
const t = (value) => ({ type: "text", value });
const r = (n) => Math.round(n * 100) / 100;
const formatear = (n) => {
  const v = Math.round(n * 100) / 100;
  return v < 0 ? `−${Math.abs(v)}` : String(v);
};

export function construirRecta(spec, id) {
  const [xmin, xmax] = spec.x;
  if (!(xmin < xmax))
    throw new Error("La recta necesita x: [mín, máx] con mín < máx");
  const px = (x) => IZQ + ((x - xmin) / (xmax - xmin)) * (DER - IZQ);
  const filas = spec.filas;
  const yFila = (i) => ARRIBA + ALTO_FILA * i + ALTO_FILA / 2;
  const yEje = ARRIBA + ALTO_FILA * filas.length + 8;
  const alto = yEje + 26;
  const marcas = (spec.marcas ?? []).map((m) =>
    typeof m === "number" ? { x: m, texto: formatear(m) } : m,
  );

  const fondo = [];
  const trazos = [];
  const puntos = [];

  filas.forEach((fila, i) => {
    const y = yFila(i);
    if (fila.resultado) {
      fondo.push(
        h("rect", {
          className: ["fila-resultado"],
          x: 2,
          y: r(y - ALTO_FILA / 2 + 3),
          width: ANCHO - 4,
          height: ALTO_FILA - 6,
          rx: 6,
        }),
      );
    }
    fondo.push(
      h("text", { className: ["nombre-fila"], x: 10, y: r(y + 4) }, [
        t(fila.etiqueta),
      ]),
      h("line", { className: ["cuadricula"], x1: IZQ, y1: y, x2: DER, y2: y }),
    );
    const estilo = fila.resultado ? "principal" : "secundaria";
    for (const tramo of fila.tramos ?? []) {
      const a = tramo.desde ?? null;
      const b = tramo.hasta ?? null;
      const [cerradoA, cerradoB] = tramo.cerrado ?? [false, false];
      const x1 = a === null ? IZQ : px(a);
      const x2 = b === null ? DER : px(b);
      trazos.push(
        h("path", {
          className: ["curva", `curva--${estilo}`, "tramo"],
          d: `M${r(x1)} ${y} L${r(x2)} ${y}`,
        }),
      );
      // Extremo infinito: punta de flecha; extremo finito: punto lleno o hueco.
      if (a === null) trazos.push(flecha(IZQ, y, -1, estilo));
      else puntos.push(punto(px(a), y, !cerradoA));
      if (b === null) trazos.push(flecha(DER, y, 1, estilo));
      else puntos.push(punto(px(b), y, !cerradoB));
    }
    for (const x of fila.excluye ?? []) puntos.push(punto(px(x), y, true));
    for (const signo of fila.signos ?? []) {
      fondo.push(
        h(
          "text",
          {
            className: ["signo"],
            x: r(px(signo.x)),
            y: r(y - 6),
            textAnchor: "middle",
          },
          [t(signo.texto)],
        ),
      );
    }
  });

  // Guías verticales en los puntos críticos, de la primera fila al eje.
  for (const m of marcas) {
    fondo.push(
      h("line", {
        className: ["guia"],
        x1: r(px(m.x)),
        y1: ARRIBA + 4,
        x2: r(px(m.x)),
        y2: yEje,
      }),
    );
  }
  // Eje numérico con las marcas.
  fondo.push(
    h("line", { className: ["eje"], x1: IZQ, y1: yEje, x2: DER, y2: yEje }),
    h("text", { className: ["nombre-eje"], x: DER + 4, y: yEje + 4 }, [t("x")]),
  );
  for (const m of marcas) {
    fondo.push(
      h("line", {
        className: ["eje"],
        x1: r(px(m.x)),
        y1: yEje - 4,
        x2: r(px(m.x)),
        y2: yEje + 4,
      }),
      h(
        "text",
        {
          className: ["marca"],
          x: r(px(m.x)),
          y: yEje + 18,
          textAnchor: "middle",
        },
        [t(m.texto)],
      ),
    );
  }

  return h(
    "svg",
    {
      className: ["grafica-svg", "recta-svg"],
      viewBox: `0 0 ${ANCHO} ${alto}`,
      role: "img",
      ariaLabelledBy: `${id}-desc`,
    },
    [...fondo, ...trazos, ...puntos],
  );
}

function punto(x, y, abierto) {
  return h("circle", {
    className: abierto ? ["punto", "punto--abierto"] : ["punto"],
    cx: r(x),
    cy: r(y),
    r: 4.5,
  });
}

function flecha(x, y, sentido, estilo) {
  const p = x - sentido * FLECHA;
  return h("path", {
    className: ["curva", `curva--${estilo}`, "tramo"],
    d: `M${r(p)} ${r(y - 5)} L${r(x)} ${y} L${r(p)} ${r(y + 5)}`,
  });
}
