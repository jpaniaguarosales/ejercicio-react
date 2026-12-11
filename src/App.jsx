import { useState, useEffect } from "react";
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

// Ejercicios 5 y 6 - Añadir y quitar
function ListaNombres() {
  const [nombres, setNombres] = useState([
    { id: 1, texto: "Jone" },
    { id: 2, texto: "Arrate" },
    { id: 3, texto: "Ane" },
    { id: 4, texto: "Amaia" },
  ]);

  const [texto, setTexto] = useState("");

  function anadirNombre(e) {
    e.preventDefault();


    if (texto.trim() === "") {

      return;
    }

    const nuevo = {
      id: Date.now(),
      texto: texto.trim(),
    };

    setNombres([...nombres, nuevo]);

    setTexto("");
  }

  function quitarNombre(id) {
    const listaNueva = nombres.filter((n) => n.id !== id);

    setNombres(listaNueva);
  }

  return (
    <div>
      <h2>Ejercicios 5 y 6 - Añadir y quitar Nombres</h2>

      <form onSubmit={anadirNombre}>
        <input
          type="text"
          value={texto}

          onChange={(e) => setTexto(e.target.value)}

        />

        <button type="submit">Añadir</button>
      </form>

      <ul>
        {nombres.map((n) => (
          <li key={n.id}>
            {n.texto}
            <button onClick={() => quitarNombre(n.id)}>Quitar</button>
          </li>
        ))}
      </ul>
    </div>
  );
}

// =========================================================================
// BATERIA DE EJERCICIOS UNIDAD  8
// =========================================================================

// Ejercicio 1 - Campo controlado

function CampoControlado() {
  const [texto, setTexto] = useState("");
  return (
    <div>
      <h2>Ejercicio 1 Bateria de Ejercicios</h2>
      <input value={texto} onChange={(e) => setTexto(e.target.value)} />
      <p>{texto}</p>
    </div>
  )
}

// Ejercicio 2 - Enviar sin recargar
function EnvioSinRecarga() {
  const [texto, setTexto] = useState("");
  const [textoE, setTextoE] = useState("");
  return (
    <>
      <div>
        <h2>Ejercicio 2 Bateria de Ejercicios</h2>
        <form onSubmit={(e) => {
          e.preventDefault();
          if (texto.trim() !== "") {
            setTextoE(texto);
            setTexto("");
          }

        }}>
          <input value={texto} onChange={(e) => setTexto(e.target.value)} />
          <button type="submit">Enviar</button>
        </form>
        <p>Texto enviado: "{textoE}"</p>
      </div>
    </>
  )

}

// Ejercicio 3 - Contador de caracteres
function ContadorB() {
  const [texto, setTexto] = useState("");
  return (
    <div>
      <h2>Ejercicio 3 - Contador de caracteres</h2>
      <textarea value={texto} onChange={(e) => setTexto(e.target.value)} />
      <p>{texto.length}</p>
    </div>
  )
}

// Ejercicio 4 - Cargar al entrar
function Posts() {
  const [post, setPost] = useState([]);
  const [cargando, setCargando] = useState(true);
  // Variable para el ejercicio 5: Error
  const [error, setError] = useState(false);
  // Para botones: 
  const [pagina, setPagina] = useState(1); 
  

  useEffect(() => {
    async function cargar() {
      setCargando(true);
      const res = await fetch(
        "https://jsonplaceholder.typicode.com/posts?_limit=10&_page="+pagina
      );

      if (!res.ok) {
        setError(true);
        
      } else {
        setPost(await res.json());
       
      }

       setCargando(false);
    }

    cargar();
  }, [pagina]);

  // Para el ejercicio 5: Aviso si la respuesta falla 
  if (cargando) return <p>Cargando...</p>;
  if (error) { // Aqui ya es error
    return <p>Error del Servidor</p>;
  }


  return (
    <div>
      <h2>Lista del Json</h2>
      <ul>
        {post.map((p) => (
          <li key={p.id}>{p.title}</li>
        )
        )}
      </ul>
      <hr />
      {pagina > 1 && <button onClick={() => setPagina(pagina - 1)}>Anterior</button>}
      <span>&nbsp;{pagina}&nbsp;</span>

      <button onClick={() => setPagina(pagina + 1)}>Siguiente</button>
      
    </div>
  )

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
        <ListaNombres />
        <hr />
        <CampoControlado />
        <hr />
        <EnvioSinRecarga />
        <hr />
        <ContadorB />
        <hr />
        <Posts />
        <hr />

      </div>
    </>
  );
}

export default App;
