import {Notificacion} from "../models/entities/notificacion.js";
import UsuariosRepository from "../repositories/usuariosRepository.js";
import UsuariosMapper from "./usuariosMapper.js";


class NotificacionesMapper{
    mapToNotificacionesObject(dataObjects) {
        return dataObjects.map(this.mapToNotificacionObject);
    }

    mapToNotificacionObject(dataObjects){
        const {usuarioDestino, mensaje} = dataObjects
        const usuario = UsuariosMapper.mapToUsuarioObject(dataObjects)
        const notificacion = new Notificacion(usuario, mensaje)
        notificacion.id = dataObjects.id
        return notificacion;
    }

}
export default new NotificacionesMapper()
