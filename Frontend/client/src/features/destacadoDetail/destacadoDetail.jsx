import "./destacadoDetail.css"
import {getProductosDestacados} from "../../services/ProductosService";
import {useEffect, useState} from "react";
import ProductItem from "../../components/productItem/productItem";
import {Box, Button, Typography} from "@mui/material";

const ProductsView = ({productos, titulo}) => {
    return (
        <Box sx={{ display: "flex", flexDirection: { xs: "column", md: "row" }, gap: 4, p: 3 }}>
            <Box
                sx={{
                    flex: { xs: "1 1 auto", md: "0 0 250px" },
                    borderRight: { md: "1px solid #ddd" },
                    p: 2,
                }}
            >
                <Typography variant="h6" fontWeight="bold" mb={2}>
                    Filtros (TODO)
                </Typography>
            </Box>


            <Box>
                <Typography variant="h5" fontWeight="bold" mb={2}>
                    {titulo}
                </Typography>

                <Box sx={{ display: "flex", flexDirection: {xs: "column", md: "row"}, alignContent: "space-around", flexWrap: "wrap", }}>
                    {productos.map((producto) => (
                        <ProductItem key={producto.id} producto={producto}/>
                    ))}
                </Box>
            </Box>
        </Box>
    )
}

const DestacadoDetail = () => {
    const [productos, setProductos] = useState([]);

    useEffect(() => {
        getProductosDestacados()
            .then((productos_destacados) => setProductos(productos_destacados))
            .catch((err) => console.error(err));
    }, [])


    return (
        <ProductsView
            productos={productos}
            titulo="Productos Destacados"
        />
    )
}

export default DestacadoDetail;