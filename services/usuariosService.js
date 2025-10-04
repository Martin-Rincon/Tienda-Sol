import UsuariosRepository from '../repositories/usuariosRepository.js';
import PedidosService from './pedidosService.js';
import ProductosService from "./productosService.js"
import UsuariosMapper   from "../mappers/usuariosMapper.js";
import NotificacionesService from './notificacionesService.js';
import UsuariosValidator from "./validators/usuariosValidator.js";



class UsuariosService {
    constructor() {
        this.usuariosRepository = new UsuariosRepository()
    }

    obtenerUsuario(usuario_id) {
        return this.usuariosRepository.findById(usuario_id)
            .then(usuario => UsuariosValidator.validarUsuario(usuario))
    }

    obtenerPedidosUsuario(usuario_id) {
        return this.obtenerUsuario(usuario_id)
            .then(usuario => PedidosService.obtenerPedidosPorIdUsuario(usuario._id))
    }

    obtenerProductosUsuario(usuario_id, filtros) {
        return this.obtenerUsuario(usuario_id)
            .then(usuario => {
                UsuariosValidator.validarVendedor(usuario)
                return ProductosService.obtenerProductosPaginadoPorUsuario(filtros, usuario._id)
            })
    }

    obtenerNotificacionesUsuario(usuario_id, filtros) {
        return this.obtenerUsuario(usuario_id)
            .then(usuario => NotificacionesService.obtenerNotificaciones(usuario._id, filtros))
    }

    crearUsuario(nuevo_usuario_json) {
        const nuevo_usuario = UsuariosMapper.map(nuevo_usuario_json)
        return this.usuariosRepository.save(nuevo_usuario)
    }
}


export default new UsuariosService();