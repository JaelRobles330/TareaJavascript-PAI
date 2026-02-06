const nombre = "Jael";
const semestre = "Quinto";
const calificacion1 = 90;
const calificacion2 = 100;
const calificacion3 = 95;

const estudiante = {
    nombre,
    semestre,
    calificacion1,
    calificacion2,
    calificacion3
}

const promedio = (estudiante.calificacion1 + estudiante.calificacion2 + estudiante.calificacion3) / 3;

console.log(promedio, promedio >= 60);