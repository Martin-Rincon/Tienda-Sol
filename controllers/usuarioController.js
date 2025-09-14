import e from "express"
import { z } from "zod"

class UsuarioController{
    constructor(usuarioService){
        this.usuarioService = usuarioService
    }

    crearUsuario(req, res){
        const body = req.body
        const resultBody = usuarioSchema.SafeParse(body)
        if(!resultBody){
            const errores = resultBody.error.errors.map(e => ({
            path: e.path.join("."),
            message: e.message
            }))
            res.status(400).json({ errores })
            return
        }

        const usuarioCreado = this.usuarioService.crearUsuario(resultBody.data)
        if(!usuarioCreado){
            res.status(400).json({error: "No se pudo crear el usuario"})
            return
        }
        res.status(201).json(usuarioCreado)
    }
}


const usuarioSchema = z.object({
    nombre: z.string().min(2).max(100),
    email: z.string().email(),
    telefono: z.string().min(7).max(15),
    tipo: z.enum(["COMPRADOR", "VENDEDOR", "ADMIN"])
})

export default new UsuarioController()