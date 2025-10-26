import Footer from "../../components/footer/Footer";
import NavBar from "../../components/navBar/NavBar";
import TabBar from "../../components/tabBar/TabBar";
import {Outlet} from "react-router";



const Layout = () => {
    return (
        <>
            <header>
                <NavBar></NavBar>
                <TabBar></TabBar>
            </header>
            <Outlet></Outlet>

            <Footer></Footer>
        </>
    );
}

export default Layout;