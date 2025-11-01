import "./productItem.css"
import {Link} from "react-router-dom";
import {Card, CardActionArea, CardContent, CardMedia, Typography} from "@mui/material";

// botones que aarezcan cuando pongo el mouse arriba, comprar o ver
const ProductItem = ({producto}) => {
    return (
        <Link to={`/productos/${producto.id}`} style={{ textDecoration: 'none', color: 'inherit'}}>
            <Card
                sx={{ width: "17rem", height: "17rem", m: 1, borderRadius: 3, boxShadow: 3, transition: "0.3s",
                    "&:hover": { boxShadow: 6, transform: "scale(1.02)" },
                }}
            >
                <CardActionArea>
                    <CardMedia
                        component="img"
                        height="200"
                        image={producto.fotos[0]}
                        alt={producto.titulo}
                        sx={{
                            height: "150px",
                            objectFit: "contain",
                            backgroundColor: "#f5f5f5",
                            padding: 1,
                        }}
                    />
                    <CardContent>
                        <Typography gutterBottom variant="h7" component="div" sx={{ textAlign: "center" }}>
                            {producto.titulo}
                        </Typography>
                        <Typography variant="body2" color="red" sx={{ textAlign: "center", mt: 1, fontWeight: "bold" }}>
                            ${producto.precio.toLocaleString("es-AR")}
                        </Typography>
                    </CardContent>
                </CardActionArea>
            </Card>
        </Link>
    );
}


export default ProductItem;