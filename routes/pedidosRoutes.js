import  PedidosController from "../controllers/pedidosController.js"
import express from "express"
import {errorHandler} from "../middlewares/errorHandler.js";



const router = express.Router()
const path_pedidos = "/pedidos"

router.get(path_pedidos + "/:id", (req, res, next) => {
    PedidosController.obtenerPedido(req, res, next)
})

router.post(path_pedidos, (req, res, next) => {
    PedidosController.crearPedido(req, res, next)
})

router.patch(path_pedidos + "/:id/estadoPedido", (req, res, next) => {
    PedidosController.actualizarPedido(req, res, next)
})

router.delete(path_pedidos + "/:id", (req, res, next) => {
    PedidosController.eliminarPedido(req, res, next)
})


router.use(errorHandler)

export default router