import { useParams } from "react-router-dom";
import './productDetail.css'
//import {productos} from "../../mockdata/Productos";
import {useEffect, useState} from "react";
import {getProducto} from "../../ProductosService";

const ProductDetail = () => {
    const { id } = useParams();
    /*const producto = productos.find(h => h.id === parseInt(id));*/
    const [producto, setProducto] = useState(null);

    useEffect(() => {
        getProducto(id)
            .then((producto_buscado) => setProducto(producto_buscado))
            .catch((err) => console.error(err))
    }, [id]);

    if (!producto) {
        return (
            <div className="producto-item">
                <div className="producto-header">
                    <h1>Producto no encontrado</h1>
                    <p>No pudimos encontrar el producto deseado</p>
                </div>
            </div>
        );
    }

    return (
        <div className="producto-detail-container">
            <div className="producto-header">
                <h1 className="producto-nombre">{producto.titulo}</h1>
            </div>

            <div className="producto-content">
                <div className="producto-image-section">
                    <img
                        src={producto.fotos[0]}
                        alt={producto.titulo}
                        className="producto-imagen"
                    />
                </div>

                <div className="producto-info-section">
                    <div className="producto-description">
                        {producto.descripcion}
                    </div>

                    <div className="producto-price-section">
                        <div className="producto-precio">$ {producto.precio?.toLocaleString()}</div>
                        <div className="price-details">Impuestos incluidos</div>
                    </div>


                </div>
            </div>



            <div className="comprar-container">
                <button className="comprar">Comprar</button>
            </div>
        </div>
    );
};


export default ProductDetail;