import NotificacionesRepository from "../repositories/notificacionesRepository.js";
import { FactoryNotificacion } from "../models/entities/factoryNotificacion.js";


class NotificacionesService{
    constructor() {
        this.notificacionesRepository = new NotificacionesRepository()
    }

    crearNotificacion(pedido){
        const factory_Notificacion = new FactoryNotificacion()
        const nueva_notificacion = factory_Notificacion.crearSegunPedido(pedido)
        this.notificacionesRepository.save(nueva_notificacion)
    }

    obtenerNotificaciones(usuario_id, filtros) {
        return this.notificacionesRepository.findByUserId(usuario_id, filtros)
    }

    leerNotificacion(notificacion_id) {
        return this.notificacionesRepository.readNotification(notificacion_id)
    }

    /*
    static instance() {
        if (!NotificacionesService.singleton) {
            NotificacionesService.singleton = new NotificacionesService();
        }
        return NotificacionesService.singleton;
    }*/
}


export default new NotificacionesService()