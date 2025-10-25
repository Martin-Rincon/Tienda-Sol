import { productos } from '../../mockdata/Productos'
import "./products_details.css"

const ProductsDetails = (props) => {
    const producto = productos.find((producto) => producto.id === parseInt(props.id));

    if (!producto) {
        return (
            <div className="producto-detalle">
                <div className="producto-header">
                    <h1>Producto no encontrado</h1>)
                    <p>No pudimos encontrar el producto deseado</p>
                </div>
            </div>
        );
    }

    return (
        <button className="producto-detalle">

            <div className="producto-body">
                <div className="producto-imagenes">
                    <img
                        src={producto.fotos[0]}
                        alt={producto.titulo}
                        className="producto-imagen-principal"
                    />
                </div>
            </div>


            <div className="producto-header">
                <h1 className="producto-nombre">{producto.titulo}</h1>
            </div>


            <div className="productoc-precio">
                <p className="precio">${producto.precio}</p>
            </div>

        </button>
    );
}

export default ProductsDetails;