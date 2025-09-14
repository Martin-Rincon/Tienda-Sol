import  z  from "zod"


class PedidoController{
    
    constructor(pedidoService){
        this.pedidoService = pedidoService
    }
    //todo; despues agregar la verificaciond e que si ell usaurio item, producto existe
    crearPedido(req, res){
        const body = req.body
        const resultBody = pedidoSchema.safeParse(body)
        if(!resultBody){
            const errores = resultBody.error.errors.map(e => ({
            path: e.path.join("."),
            message: e.message
            }))
            res.status(400).json({ errores })
            return
        }
        const pedidoCreado = this.pedidoService.crearPedido(resultBody.data) 
        if(!pedidoCreado){
            res.status(400).json({error: "No se pudo crear el pedido"})
            return
        }
        res.status(201).json(pedidoCreado)
    }

    buscarPedido(req, res){
        const resultId = idTransform.parse(req.params.id)
        if (resultId.error){
            res.status(400).json({error: "El id debe ser un número"})
        }
        const id = resultId.data
        const pedido = this.pedidoService.buscarPedido(id)
        if(!pedido){
            res.status(404).json({error: "No se encontró el pedido con el id :" + id})
            return
        }
    }
}

const idTransform = z.string().transform(((val, ctx)  => {
    const num = Number(val);
    if (isNaN(num)) {
        ctx.addIssue({
            code: "INVALID_ID",
            message: "id must be a number"
        });
        return z.NEVER;
    }
    return num;
}))

const compradorSchema = z.object({
    id: idTransform,
    nombre: z.string().min(3),
    email: z.string().email(),
    telefono: z.string().min(8).max(15),
    tipo: z.enum(["COMPRADOR", "VENDEDOR", "ADMIN"]),
    fecha: z.date()
})

const productoSchema = z.object({
    id: idTransform,
    vendedor: z.string().min(3).max(100),
    titulo: z.string().min(3).max(100),
    descripcion: z.string().min(10).max(500),
    categorias: z.string().min(3).max(50).array().min(1),
    precio: z.number().min(0),
    moneda: z.enum(["PESO_ARG", "DOLAR_USA", "REAL"]),
    stock: z.number().min(0),
    fotos: z.string().array().min(1),
    activo: z.boolean()
})
const itemPedidoSchema = z.object({
    producto: productoSchema,
    cantidad: z.number().min(1)
})  
const direccionEntregaSchema= z.object({
    calle: z.string().min(1).max(50),
    altura: z.number().min(1),
    piso : z.number().min(10).optional(),
    departamento: z.string().max(5).optional(),
    codigo_postal: z.string().min(3).max(10),
    ciudad: z.string().min(1).max(50),
    provincia: z.string().min(1).max(50),   
    pais: z.string().min(1).max(50),
    latitud: z.number(),
    longitud: z.number()
})  

const pedidoSchema = z.object({
    comprador: compradorSchema,
    items: itemPedidoSchema.array().min(1),
    moneda: z.enum(["PESO_ARG", "DOLAR_USA", "REAL"]),
    direccionEntrega: direccionEntregaSchema 
})



export default new PedidoController()