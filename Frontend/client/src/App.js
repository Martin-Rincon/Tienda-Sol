import './App.css';
import Home from "./features/home/Home";
import {BrowserRouter, Routes, Route} from "react-router-dom";
import Layout from "./features/layout/layout";
import { ToastContainer } from "react-toastify";

import ProductDetail from "./features/productDetail/productDetail";
import DestacadoDetail from "./features/destacadoDetail/destacadoDetail";
import HelpPage from "./features/helpPage/helpPage";
import ContactPage from "./features/contactPage/ContactPage";
import {CartProvider} from "./contexts/cart/cartContext";
import SearchResultPage from "./features/searchResultPage/searchResultPage";

function App() {
    return (
        <CartProvider>
            <BrowserRouter>
                <Routes>
                    <Route path="/" element={<Layout/>}>
                        <Route index element={<Home/>} />
                        <Route path="/productos" element={<SearchResultPage />} />
                        <Route path="/productos/:id" element={<ProductDetail/>}/>
                        <Route path="/contacto" element={<ContactPage/>}></Route>
                        <Route path="/destacados" element={<DestacadoDetail/>}></Route>
                        <Route path="/ayuda" element={<HelpPage/>}></Route>
                    </Route>
                </Routes>
            </BrowserRouter>

            <ToastContainer
                position="bottom-right"
                autoClose={2500}
                hideProgressBar={false}
                newestOnTop
                closeOnClick
                pauseOnFocusLoss
                draggable
                pauseOnHover
                theme="colored"
            />

        </CartProvider>
    );
}

export default App;

