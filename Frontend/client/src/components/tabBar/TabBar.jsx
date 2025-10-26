import "./TabBar.css"
import {Link} from "react-router-dom";

const TabBar = () => {
    return(
        <nav className="tabbar-bg krub-regular">
            <ul className="tabbar-menu">
                <li className="tabbar-categorias">Categorias</li>
                <li className="tabbar-ofertas">Ofertas</li>

                <li className="tabbar-destacados">
                    <Link to="/destacados" style={{textDecoration: 'none'}}>
                        Destacados
                    </Link>
                </li>

                <li className="tabbar-vender">Vender</li>

                <li className="tabbar-ayuda">
                    <Link to="/ayuda" style={{textDecoration: 'none'}}>
                        Ayuda
                    </Link>
                </li>

                <li className="tabbar-contacto">
                    <Link to="/contacto" style={{textDecoration: 'none'}}>
                        Contacto
                    </Link>
                </li>
            </ul>
        </nav>
    )
}

export default TabBar;