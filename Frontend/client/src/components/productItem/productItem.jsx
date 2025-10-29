import "./productItem.css"
import {Link} from "react-router-dom";

const ProductItem = ({producto}) => {

    return (
        <div key={producto.id} className="producto-card">
            <Link to={`/productos/${producto.id}`} style={{ textDecoration: 'none', color: 'inherit'}}>
                <div className="producto-data">

                    <img
                        src={producto.fotos[0]}
                        alt={producto.titulo}
                        className="producto-imagen"
                    />

                    <div className="producto-info">
                        <h3 className="producto-name">{producto.titulo}</h3>
                        <div className="producto-details">
                            <span className="producto-price">
                                ${producto.precio.toLocaleString("es-AR")}
                            </span>
                            <Link to={`/productos/${producto.id}`} className="producto-ver-detalles" style={{ textDecoration: 'none'}}>
                                Ver Detalles
                            </Link>
                        </div>
                    </div>
                </div>
            </Link>
        </div>
    );
}

export default ProductItem;