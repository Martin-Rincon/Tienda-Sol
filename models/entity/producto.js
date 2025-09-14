import { Moneda } from "../enums/moneda.js"

export class Producto {
    constructor(vendedor, titulo, descripcion, categoria, precio, moneda, stock, fotos) {
        this.id = null= null
        this.vendedor = vendedor
        this.titulo = titulo
        this.descripcion = descripcion
        this.categoria = categoria
        this.precio = precio
        this.moneda = moneda
        this.stock = stock
        this.fotos = fotos
        this.activo = true //Activo, visible o publico... cual suena peor?
    }
    


    // revisar
    setActivo(estado) {
        if(typeof estado !== 'boolean') {
            throw new Error('El estado debe ser un valor booleano')
        }
        this.activo = estado
    }
    
    estaDisponible(cantidad) {
        return this.stock >= cantidad
    }

    reducirStock(cantidad) {
        this.stock -= cantidad
    }

    aumentarStock(cantidad) {
        this.stock += cantidad
    }
}