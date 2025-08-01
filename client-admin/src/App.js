import Login from "./views/Login";
import Dashboard from "./views/Dashboard";
import { Routes, Route } from "react-router-dom";
import NavigationGuard from "./views/NavigationGuard";
import AddFood from "./components/AddFood";
import FoodList from "./components/FoodList";
import CategoryList from "./components/CategoryList";
import AddAdmin from "./components/AddAdmin";
import AddCategory from './components/AddCategory'
import EditFood from './components/EditFood'
import EditCategory from "./components/EditCategory";
function App() {
  return (
    <Routes>
      <Route
        path="/"
        element={
          <NavigationGuard>
            <Dashboard />
          </NavigationGuard>
        }
      >
        <Route index element={<FoodList />} />
        <Route path="AddFood" element={<AddFood />} />
        <Route path="AddAdmin" element={<AddAdmin />} />
        <Route path="CategoryList" element={<CategoryList />} />
        <Route path="AddCategory" element={<AddCategory/>} />
        <Route path="Food/:id" element={<EditFood/>} /> 
        <Route path="Category/:id" element={<EditCategory/>} /> 
      </Route>
      <Route path="/login" element={<Login />} />
    </Routes>
  );
}

export default App;
