import  PedidosController from "../controllers/pedidosController.js"
import express from "express"



const router = express.Router()
const path_pedidos = "/pedidos"

router.get(path_pedidos + "/:id", (req, res) => {
    PedidosController.obtenerPedido(req, res)
})

router.post(path_pedidos, (req, res) => {
    PedidosController.crearPedido(req, res)
})

router.patch(path_pedidos + "/:id/estadoPedido", (req, res) => {
    PedidosController.actualizarPedido(req, res)
})

router.delete(path_pedidos + "/:id", (req, res) => {
    PedidosController.eliminarPedido(req,res)
})


export default router