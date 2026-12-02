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