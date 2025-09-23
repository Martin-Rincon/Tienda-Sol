import UsuariosController from "../controllers/usuariosController.js"
import express from "express"
import {errorHandler} from "../middlewares/errorHandler.js";



const router = express.Router()
const path_usuarios = "/usuarios"


router.get(path_usuarios + "/:id", (req, res, next) => {
    UsuariosController.obtenerUsuario(req, res, next)
})

router.get(path_usuarios + "/:id/notificaciones", (req, res,next) => {
    UsuariosController.obtenerNotificacionesUsuario(req, res, next)
})

router.get(path_usuarios + "/:id/pedidos", (req, res, next) => {
    UsuariosController.obtenerPedidosUsuario(req, res, next)
})

router.post(path_usuarios, (req, res, next) => {
    UsuariosController.crearUsuario(req, res, next)
})


router.use(errorHandler)

export default router