export class UsuarioRepository {
    constructor() {
        this.usuarios = [] 
        this.nextId = 1 // Contador para asignar IDs únicos
    }

    save(usuario){
        usuario.id = this.nextId++
        this.usuarios.push(usuario)
        return usuario
    }

    delete(id){
        const indice = this.usuarios.findIndex(usuario => usuario.id === id)
        if(indice === -1) return null
        const usuario = this.usuarios[indice]
        this.usuarios.splice(indice, 1)
        return usuario
    }
    
    findById(id){
        return this.usuarios.find(usuario => usuario.id === id)
    }
}