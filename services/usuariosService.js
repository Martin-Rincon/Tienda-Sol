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

    obtenerProductosUsuario(usuario_id, pagina, filtros, ordenamiento) {
        return this.obtenerUsuario(usuario_id)
            .then(usuario => {
                UsuariosValidator.validarVendedor(usuario)
                return ProductosService.obtenerProductosPaginado(pagina,{ ...filtros, vendedor: usuario._id }, ordenamiento)
            })
    }

    obtenerNotificacionesUsuario(usuario_id, filtros) {
        return this.obtenerUsuario(usuario_id)
            .then(usuario => NotificacionesService.obtenerNotificaciones({ ...filtros, usuario_destino: usuario._id }))
    }

    crearUsuario(nuevo_usuario_json) {
        const nuevo_usuario = UsuariosMapper.map(nuevo_usuario_json)
        return this.usuariosRepository.save(nuevo_usuario)
    }
}


export default new UsuariosService();