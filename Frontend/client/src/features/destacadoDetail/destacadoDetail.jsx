import {getProductosDestacados} from "../../ProductosService";
import {Link} from "react-router-dom";
import {useEffect, useState} from "react";


const DestacadoDetail = () => {
    const [productos, setProductos] = useState([]);

    useEffect(() => {
        getProductosDestacados()
            .then((productos_destacados) => setProductos(productos_destacados))
            .catch((err) => console.error(err));
    }, []);

    return (
        <div className="productos-container">
            {productos.map((producto) => (
                <div key={producto.id} className="producto-card">
                    <img
                        src={producto.fotos[0]}
                        alt={producto.titulo}
                        className="producto-image"
                    />
                    <div className="producto-info">
                        <h3 className="producto-name">{producto.titulo}</h3>
                        <p className="producto-description">{producto.descripcion}</p>
                        <div className="producto-details">
                <span className="producto-price">
                 ${producto.precio.toLocaleString("es-AR")}
              </span>
                        </div>
                        <div className="ver-detalles-container">
              <span className="ver-detalles">
                <Link to={`/productos/${producto.id}`} className="link-no-style">
                  Ver Detalles
                </Link>
              </span>
                        </div>
                    </div>
                </div>
            ))}
        </div>
    );
}

export default DestacadoDetail;