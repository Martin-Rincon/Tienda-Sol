import PedidoController from "../controllers/pedidoController.js"
import express from "express"

const pathPedidos = "/pedidos"


const router = express.Router()
    
router.post(pathPedidos, (req, res)=>{
    PedidoController.crearPedido(req, res)
})
    
router.get(pathPedidos+"/:id",(req, res) => {
    PedidoController.buscarPedido(req, res)
})

export default router