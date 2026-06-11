import Header from "./Components/header.jsx";
import Guitarras from "./Components/guitarras.jsx";
import {useCarr} from "./Hooks/useCarrito.js";

function App() {

    const {  data,
        carrito,
        addtoCart,
        agregaralcarrito,
        quitarcarrito,
        eliminarcarrito,
        borrarcarrito,
        isEmpty,
        carritotal} = useCarr()

    return (

      <>
          <Header
          Carrito={carrito}
          eliminar={eliminarcarrito}
          agregar={agregaralcarrito}
          quitar={quitarcarrito}
          vaciar={borrarcarrito}
          isEmpty={isEmpty}
          carritotal={carritotal}
          />

          <main className="container-xl mt-5">
              <h2 className="text-center">Nuestra Colección</h2>

              <div className="row mt-5">
                  {data.map ((guitarras) => (
                          <Guitarras
                              key={guitarras.id}
                          guitarras={guitarras}
                              addtoCart={addtoCart}
                          />
                      )
                  )}


              </div>
          </main>


          <footer className="bg-dark mt-5 py-5">
              <div className="container-xl">
                  <p className="text-white text-center fs-4 mt-4 m-md-0">GuitarLA - Todos los derechos Reservados</p>
              </div>
          </footer>

      </>
  )
}

export default App
