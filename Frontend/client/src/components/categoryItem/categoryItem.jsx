import "./categoryItem.css"

const CategoryItem = ({categoria}) => {
    return(
        <div className="categoria-item">
            <button className="categoria-boton">
                <img
                    src={categoria.imagen}
                    alt={categoria.nombre}
                    className="categoria-imagen"
                />
            </button>
        </div>
    )
}

export default CategoryItem;