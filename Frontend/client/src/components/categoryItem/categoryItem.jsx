import "./categoryItem.css"

const CategoryItem = ({categoria}) => {
    return(
        <>
            <img
                src={categoria.imagen}
                alt={categoria.nombre}
                className="categoria-imagen"
            />
            <h2 className="categoria-nombre">{categoria.nombre}</h2>
        </>
    )
}

export default CategoryItem;