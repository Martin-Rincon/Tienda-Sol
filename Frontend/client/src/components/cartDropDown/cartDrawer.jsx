import { useCartContext } from '../../contexts/cart/cartContext';
import {Box, Button, Divider, Drawer, IconButton, Stack, Typography} from "@mui/material";
import React from "react";
import ClearIcon from "@mui/icons-material/Clear";
import DeleteIcon from '@mui/icons-material/Delete';

const CartDrawer = () => {
    const { cartItems, showDrawer, toggleCart, removeFromCart, clearCart } = useCartContext()

    const subtotal = cartItems.reduce((acc, item) => acc + item.precio * item.quantity, 0);

    return (
        <Drawer anchor="right" open={showDrawer} onClose={toggleCart}>
            <Box sx={{ width: 400, height: "100%" }}>
                <Box sx={{ display: "flex", justifyContent: "space-between", alignItems: "center", mb: 2, bgcolor: "#b7bf5d", '&:hover': {bgcolor: "#c6e0ae"}, }}>
                    <Typography variant="h6" sx={{ fontWeight: "bold", color: "black" }}>Carrito de Compras</Typography>
                    <IconButton onClick={toggleCart} size="small"><ClearIcon /></IconButton>
                </Box>

                <Box>
                    {cartItems.length === 0 ? (
                        <Box sx={{ textAlign: "center", mt: 10 }}>
                            <Typography variant="body2" color="text.secondary">Tu carrito está vacío</Typography>
                        </Box>
                    ) : (
                    cartItems.map((item) => (
                        <Box sx={{ display: "flex", alignItems: "flex-start", mb: 2, borderBottom: "1px solid #eee", pb: 1, gap: 2, }}>
                            <Box
                                component="img"
                                src={item.fotos[0]}
                                alt={item.titulo}
                                sx={{ width: 70, height: 70, objectFit: "contain", borderRadius: 1, border: "1px solid #ddd", mr: 2, }}
                            />
                            <Box sx={{ flex: 1, display: "flex", flexDirection: "column", }}>
                                <Stack sx={{ display: "flex", flexDirection: "row", justifyContent: "space-between", alignItems: "center", }}>
                                    <Typography variant="subtitle2" sx={{ fontWeight: 500, whiteSpace: "nowrap", }}>{item.titulo}</Typography>
                                    <IconButton onClick={() => removeFromCart(item)} size="small" color="error">
                                        <DeleteIcon fontSize="small" />
                                    </IconButton>
                                </Stack>

                                <Typography variant="body2" color="#b7bf5d" sx={{ color: "#b7bf5d", fontWeight: "bold", mt: 0.5, justifyContent: "flex-end", }}>
                                    {item.quantity} X ${item.precio.toLocaleString()}
                                </Typography>
                            </Box>
                        </Box>
                    )))}
                </Box>

                <Divider sx={{ my: 2 }} />

                {cartItems.length > 0 && (
                    <Box>
                        <Box sx={{ textAlign: "right", mb: 2 }}>
                            <Typography variant="h6" sx={{ fontWeight: "bold", color: "#b7bf5d", mb: 0.5, }}>
                                Total: ${subtotal.toLocaleString("es-AR")}
                            </Typography>
                        </Box>

                        <Button variant="contained" fullWidth sx={{ backgroundColor: "#b7bf5d", borderRadius: "30px", fontWeight: "bold", py: 1.5, "&:hover": { backgroundColor: "#c6e0ae" }, }}>
                            Iniciar compra
                        </Button>
                    </Box>
                )}

                <Button variant="text" fullWidth sx={{ mt: 1, color: "#b7bf5d", fontWeight: "medium", textDecoration: "underline", }}>
                    Ver más productos
                </Button>
            </Box>
        </Drawer>
    )
}

export default CartDrawer;