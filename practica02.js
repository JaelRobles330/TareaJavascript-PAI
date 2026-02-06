const nombre = "Jamon FUD";
const precio = 100;
const cantidad = 40;

const producto = {
  nombre,
  precio,
  cantidad,
};

const subtotal = producto.precio * producto.cantidad;
const IVA = producto.precio * 0.16;
const total = subtotal + IVA;

console.log(subtotal, IVA, total);