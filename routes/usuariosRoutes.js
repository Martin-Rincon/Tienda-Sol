import UsuariosController from "../controllers/usuariosController.js"
import express from "express"



const router = express.Router()
const path_usuarios = "/usuarios"


router.get(path_usuarios + "/:id", (req, res) => {
    UsuariosController.obtenerUsuario(req, res)
})




router.get(path_usuarios + "/:id/notificaciones", (req, res) => {
    UsuariosController.obtenerNotificaciones(req, res)
})



router.get(path_usuarios + "/:id/pedidos", (req, res) => {
    UsuariosController.obtenerPedidosUsuario(req, res)
})

router.post(path_usuarios, (req, res) => {
    UsuariosController.crearUsuario(req, res)
})

router.put(path_usuarios + "/:id", (req, res) => {
    UsuariosController.actualizarUsuario(req, res)
})

export default router