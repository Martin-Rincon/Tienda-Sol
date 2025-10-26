import './App.css';
import Home from "./features/home/Home";
import {BrowserRouter, Routes, Route} from "react-router-dom";
import Layout from "./features/layout/layout";

import ProductDetail from "./features/productDetail/productDetail";
import DestacadoDetail from "./features/destacadoDetail/destacadoDetail";
import HelpPage from "./features/helpPage/helpPage";
import ContactPage from "./features/contactPage/ContactPage";

function App() {
    return (
        <BrowserRouter>
            <Routes>
                <Route path="/" element={<Layout/>}>
                    <Route index element={<Home/>} />
                    <Route path="/productos/:id" element={<ProductDetail/>}/>
                    <Route path="/destacados" element={<DestacadoDetail/>}></Route>
                    <Route path="/ayuda" element={<HelpPage/>}></Route>
                    <Route path="/contacto" element={<ContactPage/>}></Route>
                </Route>
            </Routes>
        </BrowserRouter>
    );
}

export default App;

/*<>
          <header>
              <NavBar></NavBar>
              <TabBar></TabBar>
          </header>
          <Home></Home>
          <Footer></Footer>
      </>*/