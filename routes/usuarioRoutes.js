import UsuarioController from "../controllers/usuarioController.js";
import express from "express"

const pathUsuarios = "/usuarios"


const router = express.Router()

router.post(pathUsuarios, (req, res)=>{
    getController(UsuarioController).crearUsuario(req, res)
})

export default router