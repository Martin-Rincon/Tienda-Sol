import {Notificacion} from "../models/entities/notificacion.js";
import UsuariosRepository from "../repositories/usuariosRepository.js";
import UsuariosMapper from "./usuariosMapper.js";


class NotificacionesMapper{
    mapToNotificacionesObject(dataObjects) {
        return dataObjects.map(this.mapToNotificacionObject);
    }

    mapToNotificacionObject(dataObjects){
        const usuario = UsuariosMapper.mapToUsuarioObject(dataObjects.usuario_destino)
        const notificacion = new Notificacion(usuario, dataObjects.mensaje)
        notificacion.id = dataObjects.id
        //notificacion.fecha_alta= dataObjects.fecha_alta
        //notificacion.fecha_leida= dataObjects.fecha_leida
        return notificacion;
    }

}
export default new NotificacionesMapper()
