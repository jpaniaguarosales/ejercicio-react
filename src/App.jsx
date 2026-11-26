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
  { id: 1, nombre: "Café solo", precio: 1.20 },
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
    </>
  );
}

export default App;
