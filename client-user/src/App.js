import LandingPage from "./views/LandingPage";
import MenuPage from "./views/MenuPage";
import DetailsPage from "./views/DetailsPage";
import { Routes, Route } from "react-router-dom";
function App() {


  return (
    <div>
      <Routes>
      <Route path="/" element={<LandingPage/>}/>
      <Route path="/menu" element={<MenuPage/>}/>
      <Route path="/Details/:id" element={<DetailsPage/>}/>
      </Routes>

    </div>
  );
}

export default App;
