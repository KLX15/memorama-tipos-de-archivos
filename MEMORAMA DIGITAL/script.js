const conceptos = [
  {
    nombre: "Word",
    imagen: "word.png",
    descripcion: "Archivo de texto usado para crear documentos como cartas, tareas o reportes. Extensión: .docx"
  },
  {
    nombre: "Excel",
    imagen: "excel.png",
    descripcion: "Hoja de cálculo usada para operaciones matemáticas, tablas y gráficos. Extensión: .xlsx"
  },
  {
    nombre: "PDF",
    imagen: "pdf.png",
    descripcion: "Formato portátil que mantiene el diseño original del documento. Muy usado para compartir archivos."
  },
  {
    nombre: "HTML",
    imagen: "html.png",
    descripcion: "Lenguaje base para crear páginas web. Define la estructura del contenido."
  },
  {
    nombre: "CSS",
    imagen: "css.png",
    descripcion: "Lenguaje que da estilo a páginas web: colores, tamaños, diseño."
  },
  {
    nombre: "JavaScript",
    imagen: "js.png",
    descripcion: "Lenguaje que hace las páginas web interactivas."
  },
  {
    nombre: "ZIP",
    imagen: "zip.png",
    descripcion: "Archivo comprimido que reduce el tamaño de otros archivos."
  },
  {
    nombre: "MP3",
    imagen: "mp3.png",
    descripcion: "Formato de audio comprimido muy usado para música."
  },
  {
    nombre: "MP4",
    imagen: "mp4.png",
    descripcion: "Formato de video digital ampliamente utilizado."
  },
  {
    nombre: "PNG",
    imagen: "png.png",
    descripcion: "Formato de imagen con fondo transparente."
  }
];

// DUPLICAMOS HASTA LLEGAR A 20 (puedes agregar más luego)
while (conceptos.length < 20) {
  conceptos.push(...conceptos.slice(0, 20 - conceptos.length));
}

let tarjetas = [];
let seleccionadas = [];
let bloqueado = false;

function crearTarjetas() {
  tarjetas = [];

  conceptos.forEach((c, index) => {
    tarjetas.push({ tipo: "nombre", contenido: c.nombre, grupo: index });
    tarjetas.push({ tipo: "imagen", contenido: c.imagen, grupo: index });
    tarjetas.push({ tipo: "descripcion", contenido: c.descripcion, grupo: index });
  });

  tarjetas = tarjetas.sort(() => Math.random() - 0.5);
}

function mostrarGuia() {
  const guia = document.getElementById("guia");
  guia.innerHTML = "";

  conceptos.forEach(c => {
    const li = document.createElement("li");
    li.textContent = `${c.nombre}: ${c.descripcion}`;
    guia.appendChild(li);
  });
}

function iniciarJuego() {
  seleccionadas = [];
  bloqueado = false;

  crearTarjetas();
  mostrarGuia();

  const tablero = document.getElementById("tablero");
  tablero.innerHTML = "";

  tarjetas.forEach((tarjeta, i) => {
    const div = document.createElement("div");
    div.classList.add("tarjeta");
    div.dataset.index = i;

    div.addEventListener("click", voltearTarjeta);

    tablero.appendChild(div);
  });
}

function voltearTarjeta() {
  if (bloqueado) return;

  const index = this.dataset.index;
  const tarjeta = tarjetas[index];

  if (this.classList.contains("volteada")) return;

  this.classList.add("volteada");

  if (tarjeta.tipo === "imagen") {
    this.innerHTML = `<img src="${tarjeta.contenido}">`;
  } else {
    this.textContent = tarjeta.contenido;
  }

  seleccionadas.push({ elemento: this, tarjeta });

  if (seleccionadas.length === 3) {
    verificar();
  }
}

function verificar() {
  bloqueado = true;

  const grupos = seleccionadas.map(t => t.tarjeta.grupo);
  const todosIguales = grupos.every(g => g === grupos[0]);

  if (todosIguales) {
    seleccionadas = [];
    bloqueado = false;
  } else {
    setTimeout(() => {
      seleccionadas.forEach(t => {
        t.elemento.classList.remove("volteada");
        t.elemento.textContent = "";
        t.elemento.innerHTML = "";
      });

      seleccionadas = [];
      bloqueado = false;
    }, 1000);
  }
}

iniciarJuego();