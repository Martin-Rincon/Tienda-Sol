import fs from "node:fs/promises";
import path from "node:path";
import UsuariosMapper from "../mappers/usuariosMapper.js";

class UsuariosRepository {
    static usuariosPath = path.join("data", "usuarios.json");

    getUsers(){
        return fs.readFile(UsuariosRepository.usuariosPath)
            .then(data => {
                const dataObjects = JSON.parse(data);

                let usuarios = UsuariosMapper.mapToUsuariosObject(dataObjects);

                return usuarios;
            });
    }

    findById(usuario_id) {
        return this.getUsers()
            .then(usuarios => {
                return usuarios.find(usuario => usuario.id === Number(usuario_id))
            });
    }

    save(usuario) {
        return this.getUsers()
            .then(usuarios => {
                usuario.id = usuarios.length === 0 ? 1 : usuarios.length + 1;
                usuarios.push(usuario)
                return fs.writeFile(
                    UsuariosRepository.usuariosPath,
                    JSON.stringify(usuarios)
                ).then(() => usuario);
            });
        }
}

/*
1
//.then(() => usuario); sin corchetes se pone sin return
2
.then(() => {
    return usuario;
});
*/

export default UsuariosRepository


