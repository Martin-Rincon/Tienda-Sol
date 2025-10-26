import './App.css';
import NavBar from "./components/navBar/NavBar";
import TabBar from "./components/tabBar/TabBar";
import Home from "./components/home/Home";
import Footer from "./components/footer/Footer";

function App() {
  return (
      <>
          <header>
              <NavBar></NavBar>
              <TabBar></TabBar>
          </header>
          <Home></Home>
          <Footer></Footer>
      </>
  );
}

export default App;