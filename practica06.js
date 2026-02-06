const plataforma = {
  nombre: "Intelflix",
  plan: "premium",
  usuario: {
    nombre: "Jael Robles",
    edad: "20",
  },
  perfiles: [
    {
      nombre: "Jael Robles",
      favoritos: ["dark", "breaking bad"],
      historial: [""],
    },
    {
      nombre: "Alexis",
      favoritos: ["Reacher", "Ladybug"],
      historial: ["Reacher"],
    },
  ],
};

console.log(plataforma.usuario.nombre);

if (plataforma.usuario.plan !== "premium") {
  plataforma.usuario.plan = "gratis";
  console.log(plataforma.usuario.plan);
}

let nuevaSerie = "Ladybug";
let existeSerie = false;

for (let i = 0; i < plataforma.perfiles[0].favoritos.length; i++) {
  if (plataforma.perfiles[0].favoritos[i] === nuevaSerie) {
    existeSerie = true;
  }
}
if (!existeSerie) {
  plataforma.perfiles[0].favoritos.push(nuevaSerie);
}

console.log("Favoritos actualizados:", plataforma.perfiles[0].favoritos);

let hayHistorial = false;

for (let i = 0; i < plataforma.perfiles[0].historial.length; i++) {
  if (plataforma.perfiles[0].historial[i] !== "") {
    hayHistorial = true;
    console.log(
      "Historial de " + plataforma.perfiles[0].nombre + ":",
      plataforma.perfiles[0].historial[i],
    );
  } else {
    hayHistorial = false;
  }
}

if (plataforma.usuario.edad >= 18) {
  console.log("El usuario " + plataforma.usuario.nombre + " es mayor de edad.");
} else {
  console.log("El usuario " + plataforma.usuario.nombre + " es menor de edad.");
}
