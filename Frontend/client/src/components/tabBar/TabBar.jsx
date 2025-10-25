import "./TabBar.css"

const TabBar = () => {
    return(
        <nav className="tabbar-bg krub-regular">
            <ul className="tabbar-menu">
                <li className="tabbar-categorias">Categorias</li>
                <li className="tabbar-ofertas">Ofertas</li>
                <li className="tabbar-destacados">Destacados</li>
                <li className="tabbar-vender">Vender</li>
                <li className="tabbar-ayuda">Ayuda</li>
                <li className="tabbar-contacto">Contacto</li>
            </ul>
        </nav>
    )
}

export default TabBar