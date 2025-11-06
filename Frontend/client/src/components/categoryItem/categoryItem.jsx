import "./categoryItem.css"

const CategoryItem = ({categoria}) => {
    return(
        <div className="categoria-card">
            <div className="categoria-nombre-container">
                <h3 className="categoria-nombre">{categoria.nombre}</h3>
            </div>
            <img
                src={categoria.imagen}
                alt={categoria.nombre}
                className="categoria-imagen"
            />
        </div>
    )
}

export default CategoryItem;