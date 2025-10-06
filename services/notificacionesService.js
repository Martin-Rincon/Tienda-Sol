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

    obtenerNotificaciones(filtros) {
        return this.notificacionesRepository.findByUserId(filtros)
    }

    leerNotificacion(notificacion_id) {
        return this.notificacionesRepository.readNotification(notificacion_id)
    }
}


export default new NotificacionesService()