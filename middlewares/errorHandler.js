import {PedidoDoesNotExist} from "../errors/PedidoDoesNotExist.js";
import {UserDoesNotExist} from "../errors/UserDoesNotExist.js";
import {ProductoDoesNotExist} from "../errors/ProductoDoesNotExist.js";
import {InvalidPedidoEstadoError} from "../errors/InvalidPedidoEstadoError.js";
import {CompradorDoesNotExist} from "../errors/CompradorDoesNotExist.js";
import {InvalidPedidoItemsError} from "../errors/InvalidPedidoItemsError.js";
import {InvalidRolError} from "../errors/InvalidRolError.js";
import {NotificacionesDoesNotExist} from "../errors/NotificacionesDoesNotExist.js";

export function errorHandler(err, req, res, next){
    if(err.constructor.name===PedidoDoesNotExist.name){
        res.status(404).json({id: err.id , error: err.message})
        return;
    }

    if(err.constructor.name===UserDoesNotExist.name){
        res.status(404).json({error: err.message})
        return;
    }

    if(err.constructor.name===CompradorDoesNotExist.name){
        res.status(404).json({error: err.message})
        return;
    }
    if(err.constructor.name===NotificacionesDoesNotExist.name){
        res.status(404).json({error: err.message})
    }

    if(err.constructor.name===ProductoDoesNotExist.name){
        res.status(404).json({error: err.message})
        return;
    }

    if(err.constructor.name===InvalidPedidoEstadoError.name){
        res.status(400).json({error: err.message})
        return;
    }

    if(err.constructor.name===InvalidPedidoItemsError.name){
        res.status(400).json({error: err.message})
        return;
    }
    if(err.constructor.name===InvalidRolError.name){
        res.status(400).json({error: err.message})
        return;
    }



    res.status(500).json({error:"Ups. Algo sucedio en el servidor."})

}


