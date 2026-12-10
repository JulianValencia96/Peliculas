const peliculas = [
    {
        nombre: "El origen",
        descripcion: "Un ladrón que roba secretos corporativos a través de los sueños recibe la misión inversa de implantar una idea.",
        portada: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSaKyetIMQI4UYIy3HEY4D0rPp7OT7uODtnWgoieaygeA&s=10",
        genero: "Ciencia ficción",
        duracion: 148,
        vista: true
    },
    {
        nombre: "Matrix",
        descripcion: "Un programador descubre que la realidad que conoce es una simulación creada por máquinas inteligentes.",
        portada: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT-H4cFJbf0RlzMw3xzTv10kB6gdhBkoUTKxG-cxebRsQ&s=10",
        genero: "Ciencia ficción",
        duracion: 136,
        vista: true
    },
    {
        nombre: "Parásitos",
        descripcion: "Una familia de escasos recursos se infiltra en la vida de una familia adinerada con consecuencias inesperadas.",
        portada: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSEWP0EtvEQQKA1CUplqT-LzNuKoTzSUssOxxu_7PMoNA&s=10",
        genero: "Drama",
        duracion: 132,
        vista: false
    },
    {
        nombre: "Coco",
        descripcion: "Un niño apasionado por la música viaja accidentalmente a la Tierra de los Muertos para conocer su historia familiar.",
        portada: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQuBxPC3RE9Ibd3WhiGYEmKluWnEBsNmQniBfrgCfeCgg&s=10",
        genero: "Animación",
        duracion: 105,
        vista: true
    },
    {
        nombre: "Interestelar",
        descripcion: "Un grupo de exploradores viaja a través de un agujero de gusano en busca de un nuevo hogar para la humanidad.",
        portada: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQbOOPscgX1T33ww0SXnkeH8Ua9o0BDQBnTaoYIf9Avtg&s=10",
        genero: "Ciencia ficción",
        duracion: 169,
        vista: false
    },
    {
        nombre: "Mad Max: Furia en el camino",
        descripcion: "En un desierto postapocalíptico, una rebelde y un vagabundo huyen de un tirano en un vehículo blindado.",
        portada: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTJb5s-FKMRt1BdOGiSaBOLKaVB221p3KgAyWgWsA_-qw&s=10",
        genero: "Acción",
        duracion: 120,
        vista: false
    },
    {
        nombre: "La la land",
        descripcion: "Una aspirante a actriz y un músico de jazz luchan por cumplir sus sueños mientras se enamoran en Los Ángeles.",
        portada: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQqHQyjdNvplPC3pkrQEFox8p4DpHXsroZMxPWD2iHPKQ&s=10",
        genero: "Romance",
        duracion: 128,
        vista: true
    },
    {
        nombre: "El viaje de Chihiro",
        descripcion: "Una niña queda atrapada en un mundo mágico de espíritus y debe trabajar para liberar a sus padres.",
        portada: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTPTZRFQUD06BPIHAQ1q3azuvtpNKmnHuzupidQurS80w&s=10",
        genero: "Animación",
        duracion: 125,
        vista: false
    },
    {
        nombre: "Knives Out",
        descripcion: "Un detective investiga la misteriosa muerte de un novelista de crimen tras su fiesta de cumpleaños número 85.",
        portada: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQM4rvdmmaVGXXeNxY_pW2JkqXph0gYacpM2XD8QBt4qg&s=10",
        genero: "Misterio",
        duracion: 130,
        vista: false
    },
    {
        nombre: "Whiplash",
        descripcion: "Un joven baterista de jazz se enfrenta a un instructor exigente hasta el límite de su capacidad.",
        portada: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQOMuVJ6uqJO1OfBJYWZoZewkS13pbOVeQ3_mSsvUorvQ&s=10",
        genero: "Drama",
        duracion: 107,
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