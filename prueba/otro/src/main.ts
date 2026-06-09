import { enableAssert } from "scenerystack/assert";
import { Property } from "scenerystack/axon";
import { Bounds2 } from "scenerystack/dot";
import { platform } from "scenerystack/phet-core";
import { Display, Node, Rectangle, Text } from "scenerystack/scenery";


// Si estamos en modo desarrollo, activar las verificaciones internas
if (process.env.NODE_ENV === "development") {
   enableAssert();
}

// Propiedad que almacena los límites actuales de la ventana.  Se puede observar mediante propiedadLimitesVentana.link(...)
export const propiedadLimitesVentana = new Property(
  new Bounds2(0, 0, window.innerWidth, window.innerHeight),
);


// Nodo raíz del grafo de escena. Todo el contenido visual se agregará dentro de este nodo.
const nodoRaiz = new Node();

// El Display es el encargado de dibujar el grafo de escena en el DOM.
const pantalla = new Display(nodoRaiz, {
  allowSceneOverflow: false,
  backgroundColor: "#eee",
  listenToOnlyElement: false,
  assumeFullWindow: true,
});

// Agregar automáticamente el elemento HTML generado al documento.
document.body.appendChild(pantalla.domElement);

// Inicializar eventos del mouse, teclado y pantalla táctil.
pantalla.initializeEvents();

// Variable que indica si existe un cambio de tamaño pendiente.
let redimensionamientoPendiente = true;

// Función que actualiza el tamaño de la escena.
const redimensionar = () => {
  redimensionamientoPendiente = false;

  // Obtener los nuevos límites de la ventana.
  const limitesVentana = new Bounds2(
    0,
    0,
    window.innerWidth,
    window.innerHeight,
  );

  // Actualizar el tamaño del Display.
  pantalla.setWidthHeight(
    limitesVentana.width,
    limitesVentana.height,
  );

  // Actualizar la propiedad observable.
  propiedadLimitesVentana.value = limitesVentana;

  // Corrección para Safari en dispositivos móviles.
  if (platform.mobileSafari) {
    window.scrollTo(0, 0);
  }
};

// Función que marca que es necesario recalcular el tamaño.
const escucharRedimensionamiento = () => {
  redimensionamientoPendiente = true;
};

// Escuchar cambios de tamaño de ventana.
window.addEventListener(
  "resize",
  escucharRedimensionamiento,
);

// Escuchar cambios de orientación del dispositivo.
window.addEventListener(
  "orientationchange",
  escucharRedimensionamiento,
);

// eslint-disable-next-line @typescript-eslint/no-unused-expressions

// Escuchar cambios del viewport visual si existe.
window.visualViewport &&
  window.visualViewport.addEventListener(
    "resize",
    escucharRedimensionamiento,
  );

// Ejecutar el primer ajuste de tamaño.
redimensionar();



		// Crear un rectángulo centrado en el origen local.
		const rectanguloGiratorio = new Rectangle(
		  -150,
		  -20,
		  300,
		  40,
		  {
		    fill: "#ccc",
		  },
		);

		// Crear un texto.
		const textoContenido = new Text(
		  "Conetenido Aqui",
		  {
		    font: "24px sans-serif",
		  },
		);

		// Agregar los elementos HIJOS al nodo raíz.
		nodoRaiz.children = [
		  rectanguloGiratorio,
		  textoContenido,
		];

//
// POSICIONAMIENTO
//

// Centrar dinámicamente el texto y el rectángulo
// cuando cambie el tamaño de la ventana.
propiedadLimitesVentana.link((limites) => {

  // Colocar el texto en el centro.
  textoContenido.center = limites.center;

  // Colocar el rectángulo en el centro.
  rectanguloGiratorio.translation = limites.center;
});

//
// ANIMACIÓN
//

// Función ejecutada en cada fotograma.
pantalla.updateOnRequestAnimationFrame((dt) => {

  // Si hubo un cambio de tamaño, actualizar la escena.
  if (redimensionamientoPendiente) {
    redimensionar();
  }

  // Girar continuamente el rectángulo.
  // dt representa el tiempo transcurrido desde el último fotograma.
  rectanguloGiratorio.rotation += 2 * dt;
});
