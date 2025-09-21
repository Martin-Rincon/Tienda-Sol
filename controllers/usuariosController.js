import UsuariosService from "../services/usuariosService.js";
import { usuarioToDTO } from "../DTOs/usuariosDTO.js";
import {  usuarioSchema2, idTransform } from "./validadores.js"
import {UserDoesNotExist} from "../errors/UserDoesNotExist.js";

class UsuariosController {
    constructor() {
        this.usuariosService = UsuariosService;
    }

    obtenerUsuario(req, res, next) {
        const result_id = idTransform.safeParse(req.params.id)

        if (result_id.error) {
            res.status(400).json(result_id.error.issues)
            return
        }

        const id = result_id.data

        this.usuariosService.obtenerUsuario(id)
            .then(usuario => {
                if (!usuario) {
                    // Enviar error al middleware central
                    throw new UserDoesNotExist(id)
                }
                res.status(200).json(usuario);
            })
            .catch(next);

    }

    obtenerNotificaciones(req, res, next){
        const resultId = idTransform.safeParse(req.params.id)

        if(resultId.error) {
            res.status(400).json(resultId.error.issues)
            return
        }

        const id = resultId.data
        this.usuariosService.obtenerNotificaciones(id)
            .then(notificaciones=>{
                if (!notificaciones) {
                    res.status(404).json({error: "El usuario no tiene notificaciones"})
                    return
                }
                res.status(200).json(notificaciones)
            })
            .catch(next)


    }

    obtenerPedidosUsuario(req, res,next) { //TODO
        const result_id = idTransform.safeParse(req.params.id)

        if (result_id.error) {
            res.status(400).json(result_id.error.issues)
            return
        }

        const id = result_id.data
        this.usuariosService.obtenerPedidosUsuario(id)
            .then(pedidos =>{
                if (!pedidos) {
                res.status(404).json({error: "El usuario no tiene pedidos"})
                return
                }
                res.status(200).json(pedidos)
            })
            .catch(next)


    }

    crearUsuario(req, res, next) {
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

        this.usuariosService.crearUsuario(result_body.data)
            .then(usuarioCreado => {
                res.status(201).json(usuarioCreado);
            })
            .catch(next)
    }
}

export default new UsuariosController();