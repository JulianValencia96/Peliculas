const peliculas = [
    {
        nombre: "El origen",
        descripcion: "Un ladrón que roba secretos corporativos a través de los sueños recibe la misión inversa de implantar una idea.",
        portada: "../img/el-origen.jpg",
        genero: "Ciencia ficción",
        duracion: 148,
        vista: true
    },
    {
        nombre: "Matrix",
        descripcion: "Un programador descubre que la realidad que conoce es una simulación creada por máquinas inteligentes.",
        portada: "../img/matrix.jpg",
        genero: "Ciencia ficción",
        duracion: 136,
        vista: true
    },
    {
        nombre: "Parásitos",
        descripcion: "Una familia de escasos recursos se infiltra en la vida de una familia adinerada con consecuencias inesperadas.",
        portada: "../img/parasitos.jpg",
        genero: "Drama",
        duracion: 132,
        vista: false
    },
    {
        nombre: "Coco",
        descripcion: "Un niño apasionado por la música viaja accidentalmente a la Tierra de los Muertos para conocer su historia familiar.",
        portada: "../img/coco.jpg",
        genero: "Animación",
        duracion: 105,
        vista: true
    },
    {
        nombre: "Interestelar",
        descripcion: "Un grupo de exploradores viaja a través de un agujero de gusano en busca de un nuevo hogar para la humanidad.",
        portada: "../img/interestelar.jpg",
        genero: "Ciencia ficción",
        duracion: 169,
        vista: false
    },
    {
        nombre: "Mad Max: Furia en el camino",
        descripcion: "En un desierto postapocalíptico, una rebelde y un vagabundo huyen de un tirano en un vehículo blindado.",
        portada: "../img/Mad-Max.jpg",
        genero: "Acción",
        duracion: 120,
        vista: false
    },
    {
        nombre: "La la land",
        descripcion: "Una aspirante a actriz y un músico de jazz luchan por cumplir sus sueños mientras se enamoran en Los Ángeles.",
        portada: "../img/La-la-land.jpg",
        genero: "Romance",
        duracion: 128,
        vista: true
    },
    {
        nombre: "El viaje de Chihiro",
        descripcion: "Una niña queda atrapada en un mundo mágico de espíritus y debe trabajar para liberar a sus padres.",
        portada: "../img/chihiro.jpg",
        genero: "Animación",
        duracion: 125,
        vista: false
    },
    {
        nombre: "Knives Out",
        descripcion: "Un detective investiga la misteriosa muerte de un novelista de crimen tras su fiesta de cumpleaños número 85.",
        portada: "../img/Knives-Out.jpg",
        genero: "Misterio",
        duracion: 130,
        vista: false
    },
    {
        nombre: "Whiplash",
        descripcion: "Un joven baterista de jazz se enfrenta a un instructor exigente hasta el límite de su capacidad.",
        portada: "../img/Whiplash.jpg",
        genero: "Drama",
        duracion: 107,
        vista: true
    },
    {
        nombre: "Blade Runner 2049",
        descripcion: "Un nuevo blade runner descubre un secreto enterrado durante mucho tiempo que podría sumir en el caos lo que queda de la sociedad.",
        portada: "../img/blade-runner.jpg",
        genero: "Ciencia ficción",
        duracion: 164,
        vista: true
    },
    {
        nombre: "Dune",
        descripcion: "El hijo de una familia noble viaja al planeta más peligroso del universo para asegurar el futuro de su gente y su pueblo.",
        portada: "../img/dune.jpg",
        genero: "Ciencia ficción",
        duracion: 155,
        vista: false
    },
    {
        nombre: "La llegada",
        descripcion: "Una lingüista es reclutada por el ejército para comunicarse con formas de vida extraterrestres tras aterrizar doce naves en la Tierra.",
        portada: "../img/La-llegada.jpg",
        genero: "Ciencia ficción",
        duracion: 116,
        vista: true
    },
    {
        nombre: "Anatomía de una caída",
        descripcion: "Una mujer es sospechosa de la muerte de su marido tras una caída misteriosa, y su único testigo es su hijo con discapacidad visual.",
        portada: "../img/Anatomía.jpg",
        genero: "Drama",
        duracion: 151,
        vista: false
    },
    {
        nombre: "Cadena perpetua",
        descripcion: "Dos hombres encarcelados entablan una profunda amistad a lo largo de los años, hallando consuelo y redención mediante actos de decencia común.",
        portada: "../img/Cadena-perpetua.jpg",
        genero: "Drama",
        duracion: 142,
        vista: true
    },
    {
        nombre: "Spider-Man: Un nuevo universo",
        descripcion: "Un adolescente de Brooklyn se convierte en el Spider-Man de su realidad y debe unir fuerzas con otros héroes arácnidos de distintas dimensiones.",
        portada: "../img/Sipiderman.jpg",
        genero: "Animación",
        duracion: 117,
        vista: true
    },
    {
        nombre: "WALL-E",
        descripcion: "En un futuro lejano y abandonado, un pequeño robot compactador de basura descubre un nuevo propósito cuando conoce a una sonda llamada Eva.",
        portada: "../img/wall-e.jpg",
        genero: "Animación",
        duracion: 98,
        vista: false
    },
    {
        nombre: "John Wick",
        descripcion: "Un exasesino a sueldo sale de su retiro para perseguir a los responsables de un robo que le arrebató lo único que le quedaba de su esposa.",
        portada: "../img/John-Wick.jpg",
        genero: "Acción",
        duracion: 101,
        vista: true
    },
    {
        nombre: "Heat",
        descripcion: "Un meticuloso ladrón de bancos y un teniente de policía obsesionado con atraparlo chocan en las calles de Los Ángeles.",
        portada: "../img/Heat.jpg",
        genero: "Acción",
        duracion: 170,
        vista: false
    },
    {
        nombre: "Seven",
        descripcion: "Dos detectives persiguen a un asesino en serie que utiliza los siete pecados capitales como eje de sus crímenes.",
        portada: "../img/Seven.jpg",
        genero: "Misterio",
        duracion: 127,
        vista: true
    }
];

// console.log("Listado de peliculas:");
// peliculas.map(pelicula => {
    //     console.log(pelicula.nombre + " (" + pelicula.duracion + ") MIN");
    // });
    
const div_peliculas = document.getElementById("pelicula");
const cont_resultados = document.getElementById("cont_resultados");
const btn_buscar = document.getElementById("btn-buscar");
btn_buscar.addEventListener("click", buscar_pelicula);
const texto_buscador = document.getElementById("buscador");
const radiosFiltro = document.querySelectorAll('input[name="filtro-inicial"]');
const divGeneros = document.getElementById("fitrador-generos");
const selectGenero = document.getElementById("filtro-genero");
selectGenero.addEventListener("change", aplicarFiltroRadio);

// Ejemplo de cómo leer el valor actual cuando se necesita

function limpiar_ventana() {
    div_peliculas.innerHTML = "";
}

function renderizarLista(lista, mensajeVacio = "<p>No se encontraron películas.</p>") {
    limpiar_ventana();

    if (lista.length === 0) {
        cont_resultados.textContent = "Resultados encontrados: 0";
        div_peliculas.innerHTML = mensajeVacio;
        return;
    }
    
    cont_resultados.textContent = `Resultados encontrados: ${lista.length}`;
    
    for (const pelicula of lista) {
        const estadoVista = pelicula.vista ? "Sí" : "No";
        div_peliculas.insertAdjacentHTML(
            "beforeend",
            `<section>
            <label>Nombre: </label> ${pelicula.nombre}<br>
             <label>Descripción: </label> ${pelicula.descripcion}<br>
             <label>Portada: </label> <img src="${pelicula.portada}"><br>
             <label>Género: </label> ${pelicula.genero}<br>
             <label>Duración (min): </label> ${pelicula.duracion}<br>
             <label>Vista: </label> ${estadoVista}<br><hr>
             </section>`
            );
        }
    }
    
    function todasLasPeliculas() {
        renderizarLista(peliculas);
    }
    
    
    for (const radio of radiosFiltro) {
        radio.addEventListener("change", aplicarFiltroRadio);
    }
    
    function buscar_pelicula() {
        if(texto_buscador.value == ""){
            alert("Ingresa un titulo para buscar");
        }
        divGeneros.hidden = true;
        for(radio of radiosFiltro){
            
            radio.checked = false;
        }
        const textoBuscado = document.getElementById("buscador").value.trim().toLowerCase();
        
        if (textoBuscado === "") {
            todasLasPeliculas();
            return;
        }
        
        const coincidencias = buscador_peliculas(textoBuscado);
        renderizarLista(coincidencias, "<p>Película no encontrada, prueba con otro título.</p>");
    }
    
    function aplicarFiltroRadio() {
        const marcado = document.querySelector('input[name="filtro-inicial"]:checked');
        const generoActual = selectGenero.value;
        if (!marcado) return;
        
        const tipo = marcado.value;
        divGeneros.hidden = tipo !== "genero";
        
        if (tipo === "vistas") {
            renderizarLista(peliculas_vistas(peliculas), "<p>No hay películas vistas.</p>");
        } else if (tipo === "pendientes") {
            renderizarLista(peliculas_pendientes(peliculas), "<p>No hay películas pendientes.</p>");
        } else if (tipo === "genero") {
            renderizarLista(peliculas_por_genero(generoActual), "<p>No hay películas asociadas a este género.</p>");
    }
}

function peliculas_vistas(lista) {
    return lista.filter(pelicula => pelicula.vista === true);
}

function peliculas_pendientes(lista) {
    return lista.filter(pelicula => pelicula.vista === false);
}

function peliculas_por_genero(genero) {
    return peliculas.filter(pelicula => pelicula.genero === genero);
}

function buscador_peliculas(palabra) {
    return peliculas.filter(pelicula =>
        pelicula.nombre.toLowerCase().includes(palabra.toLowerCase())
    );
}

// console.log("Peliculas vistas: ", peliculas_vistas(peliculas));
// console.log("Peliculas pendientes por ver: ", peliculas_pendientes(peliculas));
// console.log("Peliculas por género específico: ", peliculas_por_genero("Animación"));
// let busqueda = "MA";
// console.log("Peliculas que coinciden con " + busqueda + ": ", buscador_peliculas(busqueda));

window.addEventListener("DOMContentLoaded", todasLasPeliculas);