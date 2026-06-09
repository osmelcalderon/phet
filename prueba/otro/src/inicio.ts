import { enableAssert } from "scenerystack/assert";
import { Property } from "scenerystack/axon";
import { Bounds2 } from "scenerystack/dot";
import { Display, Image, Node } from "scenerystack/scenery";
import fondoPantalla from "./imagenes/fondo.png";
import patinador from "./imagenes/patinador_derecha.png";


// Activar asserts en desarrollo
if (process.env.NODE_ENV === "development") {
  enableAssert();
}

// Propiedad observable con el tamaño de la ventana
export const propiedadLimitesVentana = new Property(
  new Bounds2(0, 0, window.innerWidth, window.innerHeight)
);

// Actualizar cuando cambie el tamaño de la ventana
window.addEventListener("resize", () => {
  propiedadLimitesVentana.value = new Bounds2(
    0,
    0,
    window.innerWidth,
    window.innerHeight
  );
});

// Nodo raíz
const nodoRaiz = new Node();

	// El Display es el encargado de dibujar el grafo de escena en el DOM.
	// Crear el Display (la ventana de visualización de Scenery). Este objeto se encarga de dibujar todo el contenido del nodo raíz dentro de la página web.
	//Solamente estás creando el objeto Display en memoria. Todavía no existe visualmente en la página.
	//Internamente Scenery crea un elemento DOM accesible mediante:
	Internamente Scenery crea un elemento DOM accesible mediante: pantalla.domElement
	const pantalla = new Display( nodoRaiz, {
	  allowSceneOverflow: false, // Si es false, ningún elemento puede dibujarse fuera de los límites  // visibles de la pantalla. Lo que salga del área visible se recorta.
	  
	  backgroundColor: "#eee", // Color de fondo de la simulación o escena.

	  listenToOnlyElement: false, // Si es false, Scenery escucha eventos de entrada (mouse, teclado, táctil, etc.) en todo el documento.
	  			      // Si fuera true solo escucharía eventos dentro del elemento HTML asociado al Display.
	  
	  assumeFullWindow: true,  // Indica que el Display debe asumir que ocupa toda la ventana, del navegador (window). Esto facilita crear simulaciones
		                   // de pantalla completa y ajustar automáticamente el tamaño.
	});

	// Agregar automáticamente el elemento HTML generado al documento.
			//const nodoRaiz = new Node();
			//const pantalla = new Display( nodoRaiz );
			//document.body.appendChild( pantalla.domElement );
			//pantalla.initializeEvents();
	document.body.appendChild(pantalla.domElement);


// Imagen de fondo
const fondo = new Image( fondoPantalla );

nodoRaiz.addChild(fondo);

// Ajustar el fondo al tamaño de la ventana
propiedadLimitesVentana.link(bounds => {

  fondo.scale = 1;

  const escalaX = bounds.width / fondo.width;
  const escalaY = bounds.height / fondo.height;

  fondo.scale = Math.max(escalaX, escalaY);

  fondo.centerX = bounds.centerX;
  fondo.centerY = bounds.centerY;

  pantalla.setWidthHeight(
    bounds.width,
    bounds.height
  );

  pantalla.updateOnRequestAnimationFrame();
});

// Primer render
pantalla.updateOnRequestAnimationFrame();
