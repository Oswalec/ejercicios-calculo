// Gráficas exactas generadas desde la fórmula del ejercicio.
// 1. compilarExpresion("2(x - 3)^2 - 5") → función x ↦ y (sin eval: analizador propio).
// 2. construirGrafica(spec) → nodo hast <figure class="grafica"> con un SVG y su leyenda.
// La usa src/lib/rehype-grafica.mjs al construir el sitio; no envía JavaScript al navegador.

const FUNCIONES = {
  sen: Math.sin,
  sin: Math.sin,
  cos: Math.cos,
  tan: Math.tan,
  sqrt: Math.sqrt,
  raiz: Math.sqrt,
  cbrt: Math.cbrt,
  abs: Math.abs,
  ln: Math.log,
  log: Math.log,
  exp: Math.exp,
  floor: Math.floor,
};
const CONSTANTES = { pi: Math.PI, e: Math.E };

function tokenizar(texto) {
  const tokens = [];
  let i = 0;
  while (i < texto.length) {
    const c = texto[i];
    if (/\s/.test(c)) {
      i++;
    } else if (/[0-9.]/.test(c)) {
      let j = i;
      while (j < texto.length && /[0-9.]/.test(texto[j])) j++;
      const valor = Number(texto.slice(i, j));
      if (Number.isNaN(valor))
        throw new Error(`Número no válido en «${texto}»`);
      tokens.push({ tipo: "num", valor });
      i = j;
    } else if (/[a-z]/i.test(c)) {
      let j = i;
      while (j < texto.length && /[a-z]/i.test(texto[j])) j++;
      const nombre = texto.slice(i, j).toLowerCase();
      if (nombre !== "x" && !(nombre in FUNCIONES) && !(nombre in CONSTANTES)) {
        throw new Error(`Nombre desconocido «${nombre}» en «${texto}»`);
      }
      tokens.push({ tipo: "id", valor: nombre });
      i = j;
    } else if ("+-*/^()".includes(c)) {
      tokens.push({ tipo: "op", valor: c });
      i++;
    } else {
      throw new Error(`Carácter no permitido «${c}» en «${texto}»`);
    }
  }
  return tokens;
}

// Gramática (de menor a mayor precedencia):
//   suma     := producto (("+" | "-") producto)*
//   producto := unario (("*" | "/") unario | unario implícito)*
//   unario   := "-" unario | potencia
//   potencia := primario ("^" unario)?
//   primario := número | x | constante | función "(" suma ")" | "(" suma ")"
export function compilarExpresion(texto) {
  const tokens = tokenizar(texto);
  let p = 0;
  const ver = () => tokens[p];
  const esOp = (v) => ver()?.tipo === "op" && ver().valor === v;
  const esperar = (v) => {
    if (!esOp(v)) throw new Error(`Se esperaba «${v}» en «${texto}»`);
    p++;
  };
  const iniciaPrimario = () =>
    ver() && (ver().tipo === "num" || ver().tipo === "id" || esOp("("));

  function suma() {
    let izq = producto();
    while (esOp("+") || esOp("-")) {
      const op = tokens[p++].valor;
      const der = producto();
      const a = izq;
      izq = op === "+" ? (x) => a(x) + der(x) : (x) => a(x) - der(x);
    }
    return izq;
  }
  function producto() {
    let izq = unario();
    for (;;) {
      if (esOp("*") || esOp("/")) {
        const op = tokens[p++].valor;
        const der = unario();
        const a = izq;
        izq = op === "*" ? (x) => a(x) * der(x) : (x) => a(x) / der(x);
      } else if (iniciaPrimario()) {
        const der = potencia();
        const a = izq;
        izq = (x) => a(x) * der(x);
      } else {
        return izq;
      }
    }
  }
  function unario() {
    if (esOp("-")) {
      p++;
      const v = unario();
      return (x) => -v(x);
    }
    return potencia();
  }
  function potencia() {
    const base = primario();
    if (esOp("^")) {
      p++;
      const exponente = unario();
      return (x) => Math.pow(base(x), exponente(x));
    }
    return base;
  }
  function primario() {
    const t = ver();
    if (!t) throw new Error(`Expresión incompleta: «${texto}»`);
    if (t.tipo === "num") {
      p++;
      return () => t.valor;
    }
    if (t.tipo === "id") {
      p++;
      if (t.valor === "x") return (x) => x;
      if (t.valor in CONSTANTES) return () => CONSTANTES[t.valor];
      const fn = FUNCIONES[t.valor];
      esperar("(");
      const arg = suma();
      esperar(")");
      return (x) => fn(arg(x));
    }
    if (esOp("(")) {
      p++;
      const v = suma();
      esperar(")");
      return v;
    }
    throw new Error(`Símbolo inesperado «${t.valor}» en «${texto}»`);
  }

  const resultado = suma();
  if (p !== tokens.length) {
    throw new Error(`Sobra texto después de la posición ${p} en «${texto}»`);
  }
  return resultado;
}

import { construirRecta } from "./recta.mjs";

// ---------- SVG ----------

const ANCHO = 480;
const ALTO = 320;
const MARGEN = 28;
const MUESTRAS = 600;

function h(tagName, properties = {}, children = []) {
  return { type: "element", tagName, properties, children };
}
const t = (value) => ({ type: "text", value });
const r = (n) => Math.round(n * 100) / 100;

function pasoDeMarcas(rango) {
  for (const paso of [
    0.1, 0.2, 0.25, 0.5, 1, 2, 5, 10, 20, 50, 100, 200, 500, 1000, 2000,
  ]) {
    // Pasos menores que 0.5 solo si dejan pocas marcas (etiquetas legibles).
    if (rango / paso <= (paso < 0.5 ? 8 : 12)) return paso;
  }
  return 2000;
}

function formatear(n) {
  const v = Math.round(n * 100) / 100;
  return v < 0 ? `−${Math.abs(v)}` : String(v);
}

export function construirGrafica(spec) {
  if (spec.tipo === "recta") {
    const id = `g${Math.abs(hash(JSON.stringify(spec)))}`;
    return h("figure", { className: ["grafica"] }, [
      construirRecta(spec, id),
      h("figcaption", {}, [
        h("p", { className: ["grafica-descripcion"], id: `${id}-desc` }, [
          t(spec.descripcion),
        ]),
      ]),
    ]);
  }
  const [xmin, xmax] = spec.x;
  const [ymin, ymax] = spec.y;
  if (!(xmin < xmax) || !(ymin < ymax)) {
    throw new Error(
      "La gráfica necesita x: [mín, máx] e y: [mín, máx] con mín < máx",
    );
  }
  const px = (x) =>
    MARGEN + ((x - xmin) / (xmax - xmin)) * (ANCHO - 2 * MARGEN);
  const py = (y) =>
    ALTO - MARGEN - ((y - ymin) / (ymax - ymin)) * (ALTO - 2 * MARGEN);
  const id = `g${Math.abs(hash(JSON.stringify(spec)))}`;

  const fondo = [];
  const conEjes = spec.ejes !== false;
  // Cuadrícula y marcas.
  const pasoX = pasoDeMarcas(xmax - xmin);
  const pasoY = pasoDeMarcas(ymax - ymin);
  let anchoEtiquetasY = 0;
  const ejeY = xmin <= 0 && 0 <= xmax ? px(0) : px(xmin);
  const ejeX = ymin <= 0 && 0 <= ymax ? py(0) : py(ymin);
  for (
    let x = Math.ceil(xmin / pasoX) * pasoX;
    conEjes && x <= xmax + 1e-9;
    x += pasoX
  ) {
    fondo.push(
      h("line", {
        className: ["cuadricula"],
        x1: r(px(x)),
        y1: MARGEN,
        x2: r(px(x)),
        y2: ALTO - MARGEN,
      }),
    );
    if (Math.abs(x) > 1e-9) {
      fondo.push(
        h(
          "text",
          {
            className: ["marca"],
            x: r(px(x)),
            y: r(Math.min(ejeX + 14, ALTO - 6)),
            textAnchor: "middle",
          },
          [t(formatear(x))],
        ),
      );
    }
  }
  for (
    let y = Math.ceil(ymin / pasoY) * pasoY;
    conEjes && y <= ymax + 1e-9;
    y += pasoY
  ) {
    fondo.push(
      h("line", {
        className: ["cuadricula"],
        x1: MARGEN,
        y1: r(py(y)),
        x2: ANCHO - MARGEN,
        y2: r(py(y)),
      }),
    );
    if (Math.abs(y) > 1e-9) {
      // ~6.5 px por carácter a 12 px: sirve para ensanchar el lienzo si hace falta.
      anchoEtiquetasY = Math.max(anchoEtiquetasY, formatear(y).length * 6.5);
      fondo.push(
        h(
          "text",
          {
            className: ["marca"],
            x: r(ejeY - 5),
            y: r(py(y) + 4),
            textAnchor: "end",
          },
          [t(formatear(y))],
        ),
      );
    }
  }
  // Ejes.
  if (conEjes) dibujarEjes(fondo, ejeX, ejeY);

  // Regiones sombreadas: van debajo de las curvas.
  const regiones = (spec.regiones ?? []).map((region) => {
    const arriba = compilarExpresion(region.arriba);
    const abajo = compilarExpresion(region.abajo ?? "0");
    const borde = [];
    const vuelta = [];
    if (region.polar) {
      // Región polar: entre r = abajo(θ) y r = arriba(θ), con θ en [desde, hasta].
      for (let i = 0; i <= MUESTRAS; i++) {
        const th =
          region.desde + ((region.hasta - region.desde) * i) / MUESTRAS;
        const r1 = arriba(th);
        const r2 = abajo(th);
        if (!Number.isFinite(r1) || !Number.isFinite(r2)) continue;
        const c = Math.cos(th);
        const s = Math.sin(th);
        borde.push(
          `${borde.length === 0 ? "M" : "L"}${r(px(r1 * c))} ${r(py(r1 * s))}`,
        );
        vuelta.unshift(`L${r(px(r2 * c))} ${r(py(r2 * s))}`);
      }
      return h("path", {
        className: ["region", `region--${region.estilo ?? "principal"}`],
        d: `${borde.join(" ")} ${vuelta.join(" ")} Z`,
      });
    }
    for (let i = 0; i <= MUESTRAS; i++) {
      const x = region.desde + ((region.hasta - region.desde) * i) / MUESTRAS;
      const y1 = limitar(arriba(x), ymin, ymax);
      const y2 = limitar(abajo(x), ymin, ymax);
      if (y1 === null || y2 === null) continue;
      borde.push(`${borde.length === 0 ? "M" : "L"}${r(px(x))} ${r(py(y1))}`);
      vuelta.unshift(`L${r(px(x))} ${r(py(y2))}`);
    }
    return h("path", {
      className: ["region", `region--${region.estilo ?? "principal"}`],
      d: `${borde.join(" ")} ${vuelta.join(" ")} Z`,
    });
  });

  // Curvas: se cortan donde la función no existe o salta (asíntotas).
  const curvas = [];
  const leyenda = [];
  const margenY = (ymax - ymin) * 1.5;
  // Sin estilo explícito: la primera curva que no es de referencia es la principal
  // y las siguientes, secundarias.
  let destacadas = 0;
  (spec.curvas ?? []).forEach((curva) => {
    const f = compilarExpresion(curva.expr);
    // Curva polar: la variable x de la fórmula es el ángulo θ y f da el radio r.
    const polar = curva.polar === true;
    // Curva paramétrica: x = exprX(t), y = expr(t), escritas con la variable x como t.
    const fx = curva.exprX ? compilarExpresion(curva.exprX) : null;
    const desde = curva.desde ?? (polar ? 0 : xmin);
    const hasta = curva.hasta ?? (polar ? 2 * Math.PI : xmax);
    const muestras = curva.muestras ?? MUESTRAS;
    const tramos = [];
    let actual = [];
    let anterior = null;
    for (let i = 0; i <= muestras; i++) {
      const u = desde + ((hasta - desde) * i) / muestras;
      const radio = polar ? f(u) : 0;
      const x = polar ? radio * Math.cos(u) : fx ? fx(u) : u;
      const y = polar ? radio * Math.sin(u) : f(u);
      const valido =
        Number.isFinite(y) && y > ymin - margenY && y < ymax + margenY;
      const salto = anterior !== null && Math.abs(y - anterior) > ymax - ymin;
      if (!valido || salto) {
        if (actual.length > 1) tramos.push(actual);
        actual = valido ? [[x, y]] : [];
      } else {
        actual.push([x, y]);
      }
      anterior = valido ? y : null;
    }
    if (actual.length > 1) tramos.push(actual);
    const estilo =
      curva.estilo ?? (destacadas === 0 ? "principal" : "secundaria");
    if (estilo !== "referencia") destacadas++;
    for (const tramo of tramos) {
      const d = tramo
        .map(([x, y], i) => `${i === 0 ? "M" : "L"}${r(px(x))} ${r(py(y))}`)
        .join(" ");
      curvas.push(h("path", { className: ["curva", `curva--${estilo}`], d }));
    }
    if (curva.etiqueta) {
      leyenda.push(
        h("li", {}, [
          h("span", {
            className: ["muestra", `muestra--${estilo}`],
            ariaHidden: "true",
          }),
          h("span", { className: ["math-inline"] }, [t(curva.etiqueta)]),
        ]),
      );
    }
  });

  // Segmentos rectos (esquemas geométricos, rectángulos de Riemann…).
  for (const seg of spec.segmentos ?? []) {
    const estilo = seg.estilo ?? "principal";
    curvas.push(
      h("path", {
        className: ["curva", `curva--${estilo}`],
        d: `M${r(px(seg.de[0]))} ${r(py(seg.de[1]))} L${r(px(seg.a[0]))} ${r(py(seg.a[1]))}`,
      }),
    );
  }

  // Rótulos libres (medidas y nombres en un esquema).
  const textos = (spec.textos ?? []).map((rotulo) =>
    h(
      "text",
      {
        className: ["rotulo"],
        x: r(px(rotulo.x)),
        y: r(py(rotulo.y) + 4),
        textAnchor: "middle",
      },
      [t(rotulo.texto)],
    ),
  );

  // Puntos destacados.
  const puntos = (spec.puntos ?? []).flatMap((punto) => {
    const nodos = [
      h("circle", {
        // Punto abierto (hueco): el valor no pertenece a la gráfica.
        className: punto.abierto ? ["punto", "punto--abierto"] : ["punto"],
        cx: r(px(punto.x)),
        cy: r(py(punto.y)),
        r: 4,
      }),
    ];
    if (punto.etiqueta) {
      nodos.push(
        h(
          "text",
          {
            className: ["etiqueta-punto"],
            x: r(px(punto.x) + 7),
            y: r(py(punto.y) - 7),
          },
          [t(punto.etiqueta)],
        ),
      );
    }
    return nodos;
  });

  // Si las etiquetas del eje y no caben a la izquierda, se amplía el lienzo.
  const izquierda = Math.ceil(Math.max(0, anchoEtiquetasY - (ejeY - 7)));
  const svg = h(
    "svg",
    {
      className: ["grafica-svg"],
      viewBox: `${-izquierda} 0 ${ANCHO + izquierda} ${ALTO}`,
      role: "img",
      ariaLabelledBy: `${id}-desc`,
    },
    [
      h("defs", {}, [
        h("clipPath", { id: `${id}-area` }, [
          h("rect", {
            x: MARGEN,
            y: MARGEN,
            width: ANCHO - 2 * MARGEN,
            height: ALTO - 2 * MARGEN,
          }),
        ]),
      ]),
      ...fondo,
      h("g", { clipPath: `url(#${id}-area)` }, [...regiones, ...curvas]),
      ...textos,
      ...puntos,
    ],
  );

  const pie = [
    h("p", { className: ["grafica-descripcion"], id: `${id}-desc` }, [
      t(spec.descripcion),
    ]),
  ];
  if (leyenda.length > 0)
    pie.unshift(h("ul", { className: ["grafica-leyenda"] }, leyenda));
  return h("figure", { className: ["grafica"] }, [
    svg,
    h("figcaption", {}, pie),
  ]);
}

function dibujarEjes(fondo, ejeX, ejeY) {
  fondo.push(
    h("line", {
      className: ["eje"],
      x1: MARGEN,
      y1: r(ejeX),
      x2: ANCHO - MARGEN,
      y2: r(ejeX),
    }),
  );
  fondo.push(
    h("line", {
      className: ["eje"],
      x1: r(ejeY),
      y1: MARGEN,
      x2: r(ejeY),
      y2: ALTO - MARGEN,
    }),
  );
  fondo.push(
    h(
      "text",
      { className: ["nombre-eje"], x: ANCHO - MARGEN + 4, y: r(ejeX + 4) },
      [t("x")],
    ),
  );
  fondo.push(
    h("text", { className: ["nombre-eje"], x: r(ejeY + 6), y: MARGEN - 10 }, [
      t("y"),
    ]),
  );
}

// Recorta y a la ventana; null si la función no existe ahí.
function limitar(y, ymin, ymax) {
  if (!Number.isFinite(y)) return null;
  return Math.min(Math.max(y, ymin), ymax);
}

function hash(texto) {
  let v = 0;
  for (let i = 0; i < texto.length; i++) v = (v * 31 + texto.charCodeAt(i)) | 0;
  return v;
}
