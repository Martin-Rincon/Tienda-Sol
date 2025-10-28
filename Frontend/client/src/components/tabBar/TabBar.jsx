import "./TabBar.css"
import {Link} from "react-router-dom";

const TabBar = () => {
    return(
        <nav className="tabbar-bg">
            <ul className="tabbar-menu">
                <li className="tabbar-categorias">
                    Categorias
                </li>
                <li className="tabbar-ofertas">
                    Ofertas
                </li>
                <li className="tabbar-destacados">
                    <Link to="/destacados" className="simple-redirection">
                        Destacados
                    </Link>
                </li>
                <li className="tabbar-vender">
                    Vender
                </li>
                <li className="tabbar-ayuda">
                    <Link to="/ayuda" className="simple-redirection">
                        Ayuda
                    </Link>
                </li>
                <li className="tabbar-contacto">
                    <Link to="/contacto" className="simple-redirection">
                        Contacto
                    </Link>
                </li>
            </ul>
        </nav>
    )
}

export default TabBar;