

import { enableAssert } from "scenerystack/assert";
import { Property } from "scenerystack/axon";
import { Bounds2 } from "scenerystack/dot";
import { platform } from "scenerystack/phet-core";
import { Display, Node, Rectangle, Text } from "scenerystack/scenery";


// Si estamos en modo desarrollo, activar las verificaciones internas
if (process.env.NODE_ENV === "development") {
   enableAssert();
}






// Crear un Node como la raíz de nuestro árbol (puede contener nodos hijos)
const scene = new Node();


// Crear un Display usando este nodo raíz y nuestro div existente
const display = new Display( scene, {
  container: document.querySelector( '#getting-started-example' ),
  backgroundColor: '#fff'
} );

// Agregar texto
scene.addChild( new Text( 'Hello World', {
  fill: 'black', // cualquier color CSS es válido
  centerX: 200, // el centro de los límites del texto estará en x = 200
  centerY: 50, // el centro de los límites del texto estará en y = 50
  font: '25px sans-serif' // cualquier declaración CSS de fuente es válida
} ) );




const rectanguloGiratorio = new Rectangle(
		  -150,
		  -20,
		  300,
		  40,
		  {
		    fill: "#ccc",
		  },
		);

scene.addChild( rectanguloGiratorio );

/*
//al asignar directamente scene.children, reemplazas todos los hijos existentes y dejas únicamente el rectángulo.
scene.children = [
  rectanguloGiratorio,
];
*/







/*
// Agregar una imagen
scene.addChild( new Image( '/assets/scenerystack-round.png', {
  scale: 0.1, // reduce la imagen al 10% de su tamaño original
  rotation: Math.PI / 6, // rota la imagen 30 grados
  left: 10, // el borde izquierdo de la imagen estará en x = 10
  centerY: 50 // el centro de los límites de la imagen estará en y = 50
} ) );
*/






// Propiedad que almacena los límites actuales de la ventana.  Se puede observar mediante propiedadLimitesVentana.link(...)
export const propiedadLimitesVentana = new Property(
  new Bounds2(0, 0, window.innerWidth, window.innerHeight),
);

//Luego escuchas los cambios de tamaño: y Ahora cualquier parte de tu aplicación puede enlazarse a esa propiedad.
window.addEventListener("resize", () => {
  propiedadLimitesVentana.value = new Bounds2(
    0,
    0,
    window.innerWidth, 
    window.innerHeight
  );
});

const texto = new Text("Hola", {
  fill: "black",
  font: "25px sans-serif"
});

propiedadLimitesVentana.link(bounds => {
  texto.centerX = bounds.centerX;
  texto.centerY = bounds.centerY;
});

scene.addChild( texto );

const rectangulo = new Rectangle(0, 0, 100, 50, {
  fill: "red"
});

scene.addChild(rectangulo);

propiedadLimitesVentana.link(bounds => {
  rectangulo.right = bounds.maxX - 20;
  rectangulo.bottom = bounds.maxY - 20;
});

// Dibujar todos los cambios realizados (en este caso, el texto y la imagen)
display.updateOnRequestAnimationFrame();  //updateDisplay();
