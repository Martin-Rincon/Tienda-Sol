export class UsuarioService {
    constructor(usuarioRepository) {
        this.usuarioRepository= usuarioRepository
    }
    
    crearUsuario(nuevoUsuarioJson) {
        const usuario = this.usuarioRepository.crearUsuario(nuevoUsuarioJson)
        return usuario
    }
}