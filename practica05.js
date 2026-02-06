const ticket = {
  id: "TCK-001",
  titulo: "Error de impresora",
  estado: "abierto",
  prioridad: "alta",
  area: "Sistemas",
  fecha: "2024-06-15-10:30:00",
  creador: {
    nombre: "Jacob",
    email: "jacob@mail.com",
  },
  asignados: ["Andres", "Ana"],
  comentarios: [
    { usuario: "Ana", mensaje: "Revisando el equipo" },
    { usuario: "Andres", mensaje: "Falta toner" },
  ],
};

console.log(`Ticket: ${ticket.titulo} | Estado: ${ticket.estado}`);

if (ticket.estado === "abierto") {
  ticket.estado = "cerrado";
  console.log(`Ticket: ${ticket.titulo} | Estado: ${ticket.estado}`);
}

let nuevoMensaje = "Mensaje de Prueba";

if (ticket.comentarios !== null) {
  ticket.comentarios.push({ usuario: "Jael", mensaje: nuevoMensaje });
}

if (ticket.comentarios !== null || ticket.comentarios !== undefined) {
  for (let i = 0; i < ticket.asignados.length; i++) {
    console.log("Asignados:", ticket.asignados[i]);
  }
}

let prioridad = "media";

if (prioridad === "alta" || prioridad === "media" || prioridad === "baja") {
  ticket.prioridad = prioridad;
  console.log(ticket.prioridad);
} else {
  console.log("Error, prioridad no valida");
}

let anaComento = false;

for (let i = 0; i < ticket.asignados.length; i++) {
  if (ticket.comentarios[i].usuario === "Ana") {
    anaComento = true;
  }
}

if (anaComento) {
  console.log("Ana si comento");
} else {
  console.log("Ana no ha comentado");
}
