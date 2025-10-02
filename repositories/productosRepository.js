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

    findByMostSold() {
        return this.model.findOne()
            .sort({cantVentas: -1})
    } //mas vendido

    findMostSoldByPage(filtros) {
        const{page=1,limit=3,maxPrice,minPrice}=filtros;
        return this.model.find(obtenerRango(minPrice,maxPrice))
            .sort({cantVentas: - 1})
            .skip((page - 1)* limit)
    }//productos mas vendidos por paginacion
}

export default ProductosRepository