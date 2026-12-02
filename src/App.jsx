import { useState } from "react";
import "./App.css";

// =========================================================================
// BLOQUE 1: COMPONENTES DE LA UD6 (Base del proyecto)
// =========================================================================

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

const productos = [
  { id: 1, nombre: "Café solo", precio: 1.2 },
  { id: 2, nombre: "Ratón inalambrico", precio: 25 },
  { id: 3, nombre: "Monitor 24 pulgadas", precio: 140 },
];

function Producto({ producto }) {
  return (
    <div>
      <h3>{producto.nombre}</h3>
      <p>Precio: {producto.precio}</p>
    </div>
  );
}

// =========================================================================
// BLOQUE 2: EJERCICIOS DE LA UD7
// =========================================================================

// EJERCICIO 1 Y 3 -> Contador y mensaje negativo

function Contador() {
  // Sintaxis useState: const [variable, funcionModificadora] = useState(valorInicial); 
  const [numero, setNumero] = useState(0);

  return (
    <div>
      <h2>Ejercicios 1 y 3</h2>
      <p>Numero: {numero}</p>

      {/* Sintaxix onClick: recibe una funcion flecha () => accion */}
      <button onClick={() => setNumero(numero + 1)}>Sumar</button>
      <button onClick={() => setNumero(numero - 1)}>Restar</button>

      {/* Sintaxix condicional (&&): si la izquierda es true, pinta lo de la derecha */}
      {numero < 0 && <p>Estás en negativo</p>}
    </div>
  );
}

// EJERCICIO 2 -> Mostrar y ocultar (basado en componentes click)
function MostrarOcultar() {
  // Empezará en false porque al cargar la página el parrafo debe estar oculto
  const [visible, setVisible] = useState(false);

  return (
    <div>
      <h2>Ejercicio 2 - Mostrar y coultar</h2>

      {/* Operador ternario: condicion ? si es true : si es false*/}
      {/* Al pulsar, !visible invierte el valor booleano actual */}
      <button onClick={() => setVisible(!visible)}>
        {visible ? "Ocultar" : "Mostrar"}
      </button>

      {/* Si visible es true, renderiza el párrafo */}
      {/* Preguntar a eneko */}
      {visible && <p>Texto oculto</p>}
    </div>
  );
}

// EJERCICIO 4 - Lista fija (basado en imprimir)
function ListaFija() {
  // Array normal de Js con cuatro nombres
  const nombres = ["Jone", "Ane", "Arrate", "Amaia"];

  return (
    <div>
      <h2>Ejercicio 4 - Lista fija</h2>
      <ul>
        {/* El atributo key es obligatorio en React para identificar cada elemento */}
        {nombres.map((nombre) => (
          <li key={nombre}>{nombre}</li>
        ))}
      </ul>
    </div>
  );
}

// =========================================================================
// BLOQUE 3: COMPONENTE PRINCIPAL APP
// =========================================================================

function App() {
  return (
    <>
      <div>
        <h1>Hola, DWEC</h1>

        <Aviso />

        <Saludo nombre="Jone" />

        <Ficha nombre="Amaia" edad={23} ciudad="Balmaseda" />

        <hr />
      </div>
      <div>
        <h1>Catálogo de productos</h1>
        {productos.map((item) => (
          <Producto key={item.id} producto={item} />
        ))}
      </div>
      <hr />

      <div>
        <h1>Ejercicios UD 7 </h1>
        <Contador />
        <hr />
        <MostrarOcultar />
        <hr />
        <ListaFija />
        <hr />
      </div>
    </>
  );
}

export default App;