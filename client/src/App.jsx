import { Routes, Route } from "react-router-dom";
import Layout from "./components/Layout";
import AppRoutes from "./routes/AppRoutes";


const App = () => {
  return (
    <Routes>

      <Route element={<Layout />}>

        <Route
          path="*"
          element={<AppRoutes />}
        />

      </Route>

    </Routes>
  );
};


export default App;