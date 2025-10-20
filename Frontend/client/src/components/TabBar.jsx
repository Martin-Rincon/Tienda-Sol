import "./TabBar.css"

const TabBar = () => {
    return(
        <>
            <header className="tabbar-bg krub-regular">
                <div className="tabbar-categorias">
                    <p>Categorías</p>
                </div>
                <div className={"tabbar-ofertas"}>
                    <p>Ofertas</p>
                </div>
                <div className={"tabbar-destacados"}>
                    <p>Destacados</p>
                </div>
                <div className={"tabbar-vender"}>
                    <p>Vender</p>
                </div>
                <div className={"tabbar-ayuda"}>
                    <p>Ayuda</p>
                </div>
            </header>
        </>
    )
}

export default TabBar