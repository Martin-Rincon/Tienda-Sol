import { productos } from '../../mockdata/Productos'
import "./productItem.css"

const ProductItem = (props) => {
    const producto = productos.find((producto) => producto.id === parseInt(props.id));

    console.log("ID recibido:", props.id);
    console.log("Productos disponibles:", productos.map(p => p.id));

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
        <button className="producto-item">
            <div className="producto-item-body">
                <div className="producto-imagen">
                    <img
                        src={producto.fotos[0]}
                        alt={producto.titulo}
                        className="imagen"
                    />
                </div>
                
                    <h1 className="titulo">
                        {producto.titulo}
                    </h1>
                    <h2 className="precio">
                        ${producto.precio}
                    </h2>
                
            </div>
        </button>
    );
}

export default ProductItem;