const USUARIO_CAJA_CAFETERIA = "tony_cajero";
const CLAVE_CAJA_CAFETERIA = "GranoTostado#24";
const MAXIMO_INTENTOS_CAJA = 3;
const TASA_CONSUMO_CAFETERIA = 0.08;
const PORCENTAJE_PROMO_DEL_DIA = 15;
const VALOR_POR_GRANO_FIDELIDAD = 2000;

const NOMBRES_PRODUCTOS_CAFETERIA = [
  "malteada de vainilla",
  "Capuchino de canela",
  "Croissant de almendra",
  "Frappé de cacao"
];
const PRECIOS_PRODUCTOS_CAFETERIA = [3500, 6000, 4500, 7500];

const productoPromoDelDia =
  NOMBRES_PRODUCTOS_CAFETERIA[new Date().getDay() % NOMBRES_PRODUCTOS_CAFETERIA.length];

let pedidosAtendidosTurno = 0;
let dineroRecaudadoTurno = 0;
let granosFidelidadTurno = 0;
const calcularPrecioConPromo = (precio, porcentaje) => {
  return precio - (precio * porcentaje) / 100;
};

const calcularTotalConConsumo = (subtotal, tasa) => {
  return Math.round(subtotal + subtotal * tasa);
};

const calcularVueltasCliente = (pago, total) => {
  return pago - total;
};

const calcularGranosGanados = (total) => {
  return Math.floor(total / VALOR_POR_GRANO_FIDELIDAD);
};

const calcularPromedioPedido = (recaudado, pedidos) => {
  return pedidos > 0 ? recaudado / pedidos : 0;
};

const validarAccesoCajaCafeteria = () => {
  let intentosUsados = 0;

  while (intentosUsados < MAXIMO_INTENTOS_CAJA) {
    const usuarioIngresado = prompt("Usuario de caja:");
    const claveIngresada = prompt("Clave de caja:");
    intentosUsados++;

    const credencialesCorrectas =
      usuarioIngresado === USUARIO_CAJA_CAFETERIA && claveIngresada === CLAVE_CAJA_CAFETERIA;

    if (credencialesCorrectas) {
      console.log("Acceso concedido. Bienvenido a la caja de mr smoothy.");
      return true;
    }

    const intentosRestantes = MAXIMO_INTENTOS_CAJA - intentosUsados;

    if (usuarioIngresado === null || claveIngresada === null) {
      console.log("Debes ingresar usuario y clave.");
    }

    if (intentosRestantes > 0) {
      console.log(`Credenciales incorrectas. Te quedan ${intentosRestantes} intento(s).`);
    }
  }

  console.log("Caja bloqueada: se agotaron los intentos.");
  return false;
};

function registrarPedidoMostrador() {
  let cartaDelDia = "Carta de hoy ( = promo del día):\n";

  for (let i = 0; i < NOMBRES_PRODUCTOS_CAFETERIA.length; i++) {
    const marcaPromo = NOMBRES_PRODUCTOS_CAFETERIA[i] === productoPromoDelDia ? " ⭐" : "";
    cartaDelDia += `${i + 1}. ${NOMBRES_PRODUCTOS_CAFETERIA[i]} - ${PRECIOS_PRODUCTOS_CAFETERIA[i]}${marcaPromo}\n`;
  }

  const indiceProducto = Number(prompt(cartaDelDia)) - 1;

  if (!Number.isInteger(indiceProducto) || indiceProducto < 0 || indiceProducto >= NOMBRES_PRODUCTOS_CAFETERIA.length) {
    console.log("Producto no válido. Pedido cancelado.");
    return;
  }

  const cantidadProducto = Number(prompt("¿Cuántas unidades desea el cliente?"));

  if (!Number.isInteger(cantidadProducto) || cantidadProducto <= 0) {
    console.log("Cantidad no válida. Pedido cancelado.");
    return;
  }

  const nombreProducto = NOMBRES_PRODUCTOS_CAFETERIA[indiceProducto];
  let precioUnitario = PRECIOS_PRODUCTOS_CAFETERIA[indiceProducto];

  if (nombreProducto === productoPromoDelDia) {
    precioUnitario = calcularPrecioConPromo(precioUnitario, PORCENTAJE_PROMO_DEL_DIA);
    console.log(`¡Promo del día aplicada a ${nombreProducto}! (-${PORCENTAJE_PROMO_DEL_DIA}%)`);
  }

  const subtotalPedido = precioUnitario * cantidadProducto;
  const totalPedido = calcularTotalConConsumo(subtotalPedido, TASA_CONSUMO_CAFETERIA);

  const pagoCliente = Number(prompt(`Total a pagar: ${totalPedido}\n¿Con cuánto paga el cliente?`));

  if (Number.isNaN(pagoCliente) || pagoCliente < totalPedido) {
    console.log("Pago insuficiente. Pedido cancelado.");
    return;
  }

  const vueltas = calcularVueltasCliente(pagoCliente, totalPedido);
  const granosGanados = calcularGranosGanados(totalPedido);

  pedidosAtendidosTurno++;
  dineroRecaudadoTurno += totalPedido;
  granosFidelidadTurno += granosGanados;

  console.log(`Pedido: ${cantidadProducto} x ${nombreProducto}`);
  console.log(`Subtotal: ${subtotalPedido} | Total con consumo: ${totalPedido}`);
  console.log(`Vueltas: ${vueltas}`);
  console.log(`Granos de fidelidad ganados: ${granosGanados}`);
}

function mostrarResumenTurno() {
  const promedioPorPedido = calcularPromedioPedido(dineroRecaudadoTurno, pedidosAtendidosTurno);
  console.log("----- Resumen del turno -----");
  console.log(`Pedidos atendidos: ${pedidosAtendidosTurno}`);
  console.log(`Dinero recaudado: ${dineroRecaudadoTurno}`);
  console.log(`Promedio por pedido: ${promedioPorPedido.toFixed(0)}`);
  console.log(`Granos de fidelidad entregados: ${granosFidelidadTurno}`);
}

function operarCajaCafeteria() {
  let opcionCaja;

  do {
    opcionCaja = prompt(
      `Café Tostado Santiago - Promo del día: ${productoPromoDelDia}\n` +
      "1. Registrar pedido\n2. Ver resumen del turno\n3. Cerrar caja"
    );

    switch (opcionCaja) {
      case "1":
        registrarPedidoMostrador();
        break;
      case "2":
        mostrarResumenTurno();
        break;
      case "3":
        break;
      default:
        console.log("Opción no válida. Elige 1, 2 o 3.");
    }
  } while (opcionCaja !== "3" && opcionCaja !== null);

  mostrarResumenTurno();
  console.log("Caja cerrada. ¡Buen turno!");
}

function iniciarJornadaCafeteria() {
  if (validarAccesoCajaCafeteria()) {
    operarCajaCafeteria();
  }
}

iniciarJornadaCafeteria();