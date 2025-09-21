import UsuariosRepository from '../repositories/usuariosRepository.js';
import PedidosService from './pedidosService.js';
import UsuariosMapper   from "../mappers/usuariosMapper.js";
import NotificacionesService from './notificacionesService.js';

import {UsuariosClient} from "../clients/usuariosClient.js";

class UsuariosService {
    constructor() {
        this.usuariosRepository = new UsuariosRepository()
        //test
        this.usuariosClient= new UsuariosClient
    }
    /*
    obtenerUsuario(id){
        return this.usuariosClient.findById
    }
    crearUsuario(nuevoUsuarioJson) {
        const nuevoUsuario = UsuariosMapper.map(nuevoUsuarioJson)

        return this.usuariosClient.createUsers(nuevoUsuario)
    }*/





    obtenerUsuario(id) {
        return this.usuariosRepository.findById(id)
            .then(usuario => {
                return usuario;
            })
    }
    obtenerPedidosUsuario(id) {
        return PedidosService.obtenerPedidosPorUserId(id)
            .then(pedidos => pedidos)
        //TODO
    }

    crearUsuario(nuevoUsuarioJson) {
        const nuevoUsuario = UsuariosMapper.mapToUsuario(nuevoUsuarioJson)

        return this.usuariosRepository.save(nuevoUsuario)
            .then(nuevoUsuario=>nuevoUsuario)
    }

    obtenerNotificaciones(userId){
        return NotificacionesService.obtenerNotificaciones(userId)
            .then(notificaciones => notificaciones)
    }
}

export default new UsuariosService()