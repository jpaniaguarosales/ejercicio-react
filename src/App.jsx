import { useState } from "react";

// Crear u reutilizar un segundo componente
function Aviso() {
  return <p>Recuerda guardar el fichero</p>;
}

function Saludo({ nombre }) {
  return <h2>Hola, {nombre}</h2>;
}

function Ficha({ nombre, edad, ciudad }) {
  return (
    <div>
      <h2>{nombre}</h2>
      <p>Edad: {edad}</p>
      <p>Ciudad: {ciudad}</p>
    </div>
  );
}

{
  /* Ejercicio 6 */
}
const productos = [
  { id: 1, nombre: "Café solo", precio: 1.2 },
  { id: 2, nombre: "Ratón inalámbrico", precio: 25 },
  { id: 3, nombre: "Monitos 24 pulgádas", precio: 140 },
];

function Producto({ producto }) {
  return (
    <div>
      <h3>{producto.nombre}</h3>
      <p>Precio {producto.precio} €</p>
    </div>
  );
}

function App() {
  return (
    <>
      <h1>Hola, DWEC</h1>
      <Aviso />
      {/* Ejercicio 4*/}
      <Saludo nombre="Jone" />
      <Saludo nombre="Ane" />
      <Saludo nombre="Arrate" />

      {/* Ejercicio 5*/}
      <Ficha nombre="Elena" edad={22} ciudad="Bilbao" />
      <Ficha nombre="Jone" edad={32} ciudad="Bilbao" />
      <Ficha nombre="Amaia" eddad={23} ciudad="Bilbao" />

      <hr />
      <div>
        <h1>Catálogo de productos</h1>
        {productos.map((item) => (
          <Producto key={item.id} producto={item} />
        ))}
      </div>

      <Clic />
      <Imprimir />
      <Tareas />
    </>
  );
}

function Clic() {
  const [visible, setVisible] = useState(true);
  return (
    <div>
      {visible && <p>Solo si es true</p>}
      {/* Solo se muestra si visible es true  */}
      {visible ? <p>Se ve</p> : <p>Está oculto</p>}

      <button onClick={() => setVisible(!visible)}>
        {visible ? <p>Activar</p> : <p>Desactivar</p>}
      </button>
    </div>
  );
}

function Imprimir() {
  const frutas = ["Manzana", "Naranja", "Mandarina"];

  return (
    <div>
      <ul>
        {frutas.map((f) => (
          <li key={f}>{f} </li>
        ))}
      </ul>
    </div>
  );
}

function Tareas() {
  const [tareas, setTareas] = useState([]);

  return (
    <>
      <ul>
        
        {tareas.map((t) => (
          <li key={t.id}>{t.texto}</li>
        ))}
  
      </ul>

      <button onClick={() => {
        const nueva = { id: Date.now(), texto: "Nueva tarea " + Date.now() };
        setTareas([...tareas, nueva]);
      }}>Añadir tarea

      </button>

   
    </>
  );

//   Explicacion linea a linea
//   Definicion de constantes
//  se abre el return que devolvera html 
//  etiqueta para envolverlo todo (podría ser un div)
//       abrimos lista
//         hacemos un map para recorrernos las tareas
//           y pintamos cada línea
//         cerramos el área de pintar (el html viene rodeado por ( )
//       cerramos el map
//      cerramos la lista

//       creamos el botón con el onClick y le ponemos llaves porque tiene multiples lineas
//        creamos la nueva tarea (Date.now() nos da un numero que utilizamos para diferenciar unas tareas de otras)
//         generamos un nuevo array de tareas y lo reasigna a Tareas
//       cerramos el onClick y el botón.
//     cerramos la etiqueta que envuelve todo
// cerramos el return
// cerramos la función


}

export default App;
