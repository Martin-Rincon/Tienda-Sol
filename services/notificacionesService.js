import NotificacionesRepository from "../repositories/notificacionesRepository.js";
import { Notificacion } from "../models/entities/notificacion.js";
import { FactoryNotificacion } from "../models/entities/factoryNotificacion.js";

class NotificacionesService{
    constructor() {
        this.notificacionesRepository = new NotificacionesRepository()
    }

    crearNotificacion(pedido){
        const factoryNotificacion = new FactoryNotificacion()
        const nuevaNotificacion = factoryNotificacion.crearSegunPedido(pedido)
        this.notificacionesRepository.save(nuevaNotificacion)

    }
    obtenerNotificaciones(userId){
        return this.notificacionesRepository.findByUserId(userId)
            .then(notificaciones=>notificaciones)
    }
}

export default new NotificacionesService()