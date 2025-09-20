import path from "node:path";
import fs from "node:fs/promises";
import PedidosMapper from "../mappers/pedidosMapper.js";
import NotificacionesMapper from "../mappers/notificacionesMapper.js";

class NotificacionesRepository {
    static notificacionesPath = path.join("data", "notificaciones.json");

    getNotifications(){

        return fs.readFile(NotificacionesRepository.notificacionesPath)
            .then(data => {
                const dataObjects = JSON.parse(data);

                let notificaciones = NotificacionesMapper.mapToNotificacionesObject(dataObjects);

                return notificaciones;
            });


    }

    save(notificacion) {
        this.getNotifications()
            .then(notificaciones =>{
                notificacion.id = notificaciones.length === 0 ? 1 : notificaciones.length + 1;
                notificaciones.push(notificacion)
                fs.writeFile(
                    NotificacionesRepository.notificacionesPath,
                    JSON.stringify(notificaciones)
                ).then(() => notificaciones);
            });

    }

    findByUserId(userId) {
        return this.getNotifications()
            .then(notificaciones=>{
                return notificaciones.filter(n => n.usuario_destino.id === Number(userId))
            })

    }
}

export default NotificacionesRepository