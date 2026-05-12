import { useEffect, useState } from "react";
import "./App.css";

function App() {

    const [productos, setProductos] = useState([]);

    useEffect(() => {
        obtenerProductos();
    }, []);

    const obtenerProductos = async () => {

        try {

            const response = await fetch(
                "https://localhost:7260/api/Productos"
            );

            const data = await response.json();

            setProductos(data);

        } catch (error) {

            console.error(
                "Error al obtener productos:",
                error
            );
        }
    };

    return (

        <div className="contenedor">

            <h1>
                Sistema de Inventario
            </h1>

            <table>

                <thead>
                    <tr>
                        <th>Id</th>
                        <th>Nombre</th>
                        <th>Categoría</th>
                        <th>Precio</th>
                        <th>Stock</th>
                    </tr>
                </thead>

                <tbody>

                    {productos.map((producto) => (

                        <tr key={producto.id}>

                            <td>{producto.id}</td>

                            <td>{producto.nombre}</td>

                            <td>{producto.categoria}</td>

                            <td>
                                ₡ {producto.precio}
                            </td>

                            <td>{producto.stock}</td>

                        </tr>

                    ))}

                </tbody>

            </table>

        </div>
    );
}

export default App;