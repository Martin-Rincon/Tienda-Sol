import "./destacadoDetail.css"
import {getProductosDestacados} from "../../ProductosService";
import {useEffect, useState} from "react";
import ProductItem from "../../components/productItem/productItem";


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
                <ProductItem producto={producto}/>
            ))}
        </div>
    );
}

export default DestacadoDetail;