import {Repository} from "./repository.js";
import {ProductModel} from "../models/entities/producto.js";
import {obtenerRango} from "./functions/obtenerRango.js";
import {sortMethod} from "./functions/sortMethod.js";


class ProductosRepository  extends Repository {
    constructor() {
        super(ProductModel);
    }

    findbyPage(filtros) {
        const {page, sort, maxPrice, minPrice} = filtros
        const limit = 3

        return this.model.find(obtenerRango( minPrice, maxPrice))
            .limit(limit)
            .skip((page - 1) * limit)
            .sort(sortMethod(sort))
    }
    //TODO el producto mas vendido
}



export default ProductosRepository