import "./productItem.css"
import {Link} from "react-router-dom";

const ProductItem = ({producto}) => {

    return (
        <Link to={`/productos/${producto.id}`} style={{ textDecoration: 'none', color: 'inherit'}}>
            <div key={producto.id} className="producto-card">
                <div className="producto-card-body">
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
                            <div className="producto-ver-detalles" style={{ textDecoration: 'none'}}>
                                Ver Detalles
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </Link>
    );
}

export default ProductItem;