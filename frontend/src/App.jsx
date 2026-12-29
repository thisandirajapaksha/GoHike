import { BrowserRouter, Routes, Route } from "react-router-dom";

import Home from "./pages/Home";
import Destinations from "./pages/Destinations";
import DestinationDetails from "./pages/DestinationDetails";

function App() {

  return (

    <BrowserRouter>

      <Routes>

        {/* HOME PAGE */}

        <Route
          path="/"
          element={<Home />}
        />


        {/* ALL DESTINATIONS */}

        <Route
          path="/destinations"
          element={<Destinations />}
        />


        {/* INDIVIDUAL DESTINATION DETAILS */}

        <Route
          path="/destinations/:slug"
          element={<DestinationDetails />}
        />

      </Routes>

    </BrowserRouter>

  );

}

export default App;