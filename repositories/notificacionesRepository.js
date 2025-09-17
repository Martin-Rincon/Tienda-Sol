class NotificacionesRepository {
    constructor() {
        this.notificaciones = []
        this.ultimo_id = 1;
    }

    save(notificacion) {
        notificacion.id = this.ultimo_id++;
        this.notificaciones.push(notificacion)
    }
    findByUserId(user) {
        return this.notificaciones.filter(n => n.usuario_destino.id === user)
    }
}

export default NotificacionesRepository