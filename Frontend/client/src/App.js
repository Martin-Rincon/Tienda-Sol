import './App.css';
import NavBar from "./components/NavBar";
import TabBar from "./components/TabBar";
import Home from "./components/Home";

function App() {
  return (
      <>
          <header>
              <NavBar></NavBar>
              <TabBar></TabBar>
          </header>
          <Home></Home>
      </>
  );
}

export default App;