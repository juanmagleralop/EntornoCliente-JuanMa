class Persona {
  constructor(nombre, email, edad) {
    this.nombre = nombre;
    this.email = email;
    this.edad = edad;
  }

  mostrarInformacion() {
    return `Nombre: ${this.nombre} Email: ${this.email} Edad: ${this.edad}`;
  }
}

class Alumno extends Persona {
  constructor(
    nombre,
    email,
    edad,
    contraseña,
    fecha,
    curso,
    modalidad,
    lenguajes,
  ) {
    super(nombre, email, edad);
    this.contraseña = contraseña;
    this.fecha = fecha;
    this.curso = curso;
    this.modalidad = modalidad;
    this.lenguajes = lenguajes;
  }

  mostrarInformacion() {
    return (
      super.mostrarInformacion() +
      ` Contraseña: ${this.contraseña} Fecha Nacimiento: ${this.fecha} Curso: ${this.curso} Modalidad: ${this.modalidad} Lenguajes: ${this.lenguajes.join(", ")}`
    );
  }
}

class Escuela {
  constructor(alumnos) {
    this.alumnos = alumnos;
  }
}

let formulario = document.getElementById("formulario");
let btn = formulario.elements["envio"];
let escuela = new Escuela([]);
btn.addEventListener("click", () => {
  let errores = [];
  let caja = document.getElementById("caja");
  caja.innerHTML = "";
  let nombre = formulario.elements["nombre"];
  let correo = formulario.elements["correo"];
  let password = formulario.elements["password"];
  let edad = formulario.elements["edad"];
  let fechaNac = formulario.elements["fechaNac"];
  let curso = formulario.elements["curso"];
  let cursoBueno = curso.options[curso.selectedIndex].text;
  let modalidad = document.querySelectorAll('input[name="modalidad"]');
  let lenguajes = document.querySelectorAll('input[name="lenguajes"]');
  let condicion = formulario.elements["condiciones"];

  if (!comprobarNombre(nombre.value)) {
    errores.push("El nombre es incorrecto");
  }
  if (!comprobarCorreo(correo.value)) {
    errores.push("El correo no es válido");
  }
  if (!comprobarPassword(password.value)) {
    errores.push("La contraseña no es válida");
  }
  if (!comprobarEdad(edad.value)) {
    errores.push("La edad no es válida");
  }
  if (!comprobarFecha(fechaNac.value)) {
    errores.push("La fecha no es válida");
  }
  if (!comprobarCurso(curso)) {
    errores.push("Seleccione un curso por favor");
  }
  let seleccionado = false;
  let modalidadSeleccionada = "";
  for (let i of modalidad) {
    if (i.checked) {
      modalidadSeleccionada = i.value;
      seleccionado = true;
    }
  }
  if (!seleccionado) {
    errores.push("Elija una modalidad porfavor");
  }

  let lenguajesSeleccionados = [];
  for (let i of lenguajes) {
    if (i.checked) {
      lenguajesSeleccionados.push(i.value);
    }
  }

  if (lenguajesSeleccionados.length <= 0) {
    errores.push("Selecciones un lenguaje porfavor");
  }

  if (!condicion.checked) {
    errores.push("Acepte las condiciones porfavor");
  }

  if (errores.length > 0) {
    for (let i of errores) {
      caja.innerHTML += `<p>${i}</p>`;
    }
  } else {
    let alumno = new Alumno(
      nombre.value,
      correo.value,
      Number(edad.value),
      password.value,
      fechaNac.value,
      cursoBueno,modalidadSeleccionada,lenguajesSeleccionados
    );
    escuela.alumnos.push(alumno);
    for(let i of escuela.alumnos){
        caja.innerHTML += i.mostrarInformacion();
    }
    
    formulario.reset();
  }
});

function comprobarNombre(nombre) {
  if (nombre === "") {
    return false;
  }
  return true;
}

function comprobarCorreo(correo) {
  if (!correo.includes("@") || !correo.includes(".") || correo === "") {
    return false;
  }
  return true;
}

function comprobarPassword(password) {
  if (password === "") {
    return false;
  }
  return true;
}

function comprobarEdad(edad) {
  if (edad < 16 || edad === "") {
    return false;
  }
  return true;
}

function comprobarFecha(fecha) {
  if (fecha === "") {
    return false;
  }
  return true;
}

function comprobarCurso(curso) {
  if (curso === "") {
    return false;
  }
  return true;
}

function comprobarModalidad(modalidad) {
  if (modalidad === "") {
    return false;
  }
  return true;
}
