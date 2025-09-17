export function usuarioToDTO(usuario) {
    return {
        "nombre": usuario.nombre,
        "email": usuario.email,
        "telefono": usuario.telefono,
        "tipo": usuario.tipo,
        "fecha_alta": usuario.fecha_alta
    }
}