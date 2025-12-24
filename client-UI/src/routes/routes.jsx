import { BrowserRouter, Routes, Route } from "react-router-dom";
import ItineraryPage from "../modules";
import Layout from "../layout";

export default function AppRoutes() {
  return (
    <BrowserRouter>
      <Routes>
        <Route
          path="/"
          element={
            <Layout>
              <ItineraryPage />
            </Layout>
          }
        />
      </Routes>
    </BrowserRouter>
  );
}
