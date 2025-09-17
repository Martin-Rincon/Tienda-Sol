import UsuariosService from "../services/usuariosService.js";
import { usuarioToDTO } from "../DTOs/usuariosDTO.js";
import {  usuarioSchema2, idTransform } from "./validadores.js"

class UsuariosController {
    constructor() {
        this.usuariosService = UsuariosService;
    }

    obtenerUsuario(req, res) {
        const result_id = idTransform.safeParse(req.params.id)

        if (result_id.error) {
            res.status(400).json(result_id.error.issues)
            return
        }

        const id = result_id.data
        const usuario = this.usuariosService.obtenerUsuario(id);

        if (!usuario) {
            res.status(404).json({error: "Usuario no encontrado"})
            return
        }

        res.status(200).json(usuario)
    }

    obtenerNotificaciones(req, res){
        const resultId = idTransform.safeParse(req.params.id)

        if(resultId.error) {
            res.status(400).json(resultId.error.issues)
            return
        }

        const id = resultId.data
        const notificaciones = this.usuariosService.obtenerNotificaciones(id);

        if (!notificaciones) {
            res.status(404).json({error: "El usuario no tiene notificaciones"})
            return
        }

        res.status(200).json(notificaciones)
    }

    obtenerPedidosUsuario(req, res) {
        const result_id = idTransform.safeParse(req.params.id)

        if (result_id.error) {
            res.status(400).json(result_id.error.issues)
            return
        }

        const id = result_id.data
        const pedidos = this.usuariosService.obtenerPedidosUsuario(id);

        if (!pedidos) {
            res.status(404).json({error: "El usuario no tiene pedidos"})
            return
        }

        res.status(200).json(pedidos)
    }

    crearUsuario(req, res) {
        const body = req.body
        const result_body = usuarioSchema2.safeParse(body)

        if (!result_body.success) {
            const errores = result_body.error.issues.map(e => ({
                path: e.path.join("."),
                message: e.message
            }));
            res.status(400).json({errores})
            return
        }

        const usuario_creado = this.usuariosService.crearUsuario(result_body.data);

        if (!usuario_creado) {
            res.status(404).json({error: "Error al crear el usuario"})
            return
        }

        res.status(201).json(usuario_creado)
    }
}

export default new UsuariosController();