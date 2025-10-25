import './App.css';
import NavBar from "./components/navBar/NavBar";
import TabBar from "./components/tabBar/TabBar";
import Home from "./components/home/Home";
import ProductsDetails from "./features/productos/products_details";

function App() {
  return (
      <>
          <header>
              <NavBar></NavBar>
              <TabBar></TabBar>
          </header>
          <Home></Home>
          <ProductsDetails id="2"></ProductsDetails>
      </>
  );
}

export default App;