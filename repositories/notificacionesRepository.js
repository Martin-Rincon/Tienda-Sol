import {Repository} from "./repository.js";
import {NotificationModel} from "../models/entities/notificacion.js"


class NotificacionesRepository extends Repository {

    constructor() {
        super(NotificationModel);
    }

    findByUserId(userId) {
        return this.model.find({usuario_destino : userId})
            .then(notificaciones => notificaciones)
    }
}

export default NotificacionesRepository