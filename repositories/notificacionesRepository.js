import {Repository} from "./repository.js";
import {NotificationModel} from "../models/entities/notificacion.js"


class NotificacionesRepository extends Repository {

    constructor() {
        super(NotificationModel);
    }

    findByUserId(user_id, filtros) {
        return this.model.find({usuario_destino : user_id,
        leida: filtros.leida})
    }

    readNotification(notificationId) {
        return this.model.findById(notificationId)
            .then( notificacion=>{
                notificacion.marcarComoLeida()
                return notificacion.save()
            })
    }
}


export default NotificacionesRepository