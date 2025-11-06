import React from 'react';
import { useCartContext } from '../../contexts/cart/cartContext';
import {Box, Typography, Button, Divider, IconButton, Snackbar, Paper} from "@mui/material";
import ClearIcon from '@mui/icons-material/Clear';

const CartDropdown = () => {
    const { handleCloseSnackbar, lastAdded, showLastAdded } = useCartContext();

    if (!lastAdded) return null;

    return (
        <Snackbar
            key={lastAdded._cartEventId}
            open={showLastAdded}
            onClose={handleCloseSnackbar}
            anchorOrigin={{ vertical: "top", horizontal: "right" }}
            autoHideDuration={2500}
            sx={{ mt: 2 }}
        >
            <Paper
                elevation={4}
                sx={{
                    p: 2,
                    borderRadius: 3,
                    display: "flex",
                    flexDirection: "column",
                    gap: 1,
                    minWidth: 280,
                    backgroundColor: "#fff",
                }}
            >
                <Box sx={{ display: "flex", flexDirection: "Column" }}>
                    <Box>
                        <Box
                            component="img"
                            src={lastAdded.fotos[0]}
                            alt={lastAdded.titulo}
                            sx={{ width: 30, height: 30, objectFit: "contain", borderRadius: 2, border: "1px solid #eee", backgroundColor: "#fafafa", }}
                        />

                        <Box sx={{ display: "flex", flexDirection: "Column" }}> {/*Totulos y PRECIO*/}
                            <Box sx={{ display: "flex", flexDirection: "row" }}> {/*Totulos y demas*/}
                                <Typography variant="subtitle1">{lastAdded.titulo}</Typography>
                                <IconButton aria-label="delete" size="small">
                                    <ClearIcon fontSize="inherit" />
                                </IconButton>
                            </Box>

                            <Box>
                                <Typography variant="body2" color="red" sx={{ textAlign: "center", mt: 1, fontWeight: "bold" }}>
                                    ${lastAdded.precio.toLocaleString("es-AR")}
                                </Typography>
                            </Box>
                        </Box>
                    </Box>

                    <Divider sx={{ my: 2 }} />

                    <Box> {/*total (traer la cantidad)*/}
                        <Typography variant="body2" color="red" sx={{ textAlign: "center", mt: 1, fontWeight: "bold" }}>
                            ${lastAdded.precio.toLocaleString()}
                        </Typography>
                    </Box>

                    <Box> {/*botom para ir a pagar*/}
                        <Button variant="contained" size="large" color="#6e9c1a">Ver Carrito</Button>
                    </Box>
                </Box>
            </Paper>
        </Snackbar>
    )
}

export default CartDropdown;