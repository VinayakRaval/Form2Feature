import {
  BrowserRouter,
  Routes,
  Route,
  Navigate
} from "react-router-dom";

// Auth Pages

import Login from "./pages/Login";

import Register from "./pages/Register";

import ForgotPassword from "./pages/ForgotPassword";

import ResetPassword from "./pages/ResetPassword";

// Main Pages

import Dashboard from "./pages/Dashboard";

import WeatherPage from "./pages/WeatherPage";

import CropPricesPage from "./pages/CropPricesPage";

import MandiPage from "./pages/MandiPage";

import AIRecommendationPage from "./pages/AIRecommendationPage";

import DiseaseDetectionPage from "./pages/DiseaseDetectionPage";

import FarmerProfilePage from "./pages/FarmerProfilePage";

// Protected Route

function ProtectedRoute({
  children
}) {

  const token =
    localStorage.getItem(
      "token"
    );

  // If Not Logged In

  if (!token) {

    return (
      <Navigate
        to="/"
        replace
      />
    );
  }

  // If Logged In

  return children;
}

function App() {

  return (

    <BrowserRouter>

      <Routes>

        {/* LOGIN */}

        <Route
          path="/"
          element={<Login />}
        />

        {/* REGISTER */}

        <Route
          path="/register"
          element={<Register />}
        />

        {/* FORGOT PASSWORD */}

        <Route
          path="/forgot-password"
          element={<ForgotPassword />}
        />

        {/* RESET PASSWORD */}

        <Route
          path="/reset-password/:token"
          element={<ResetPassword />}
        />

        {/* DASHBOARD */}

        <Route
          path="/dashboard"
          element={
            <ProtectedRoute>

              <Dashboard />

            </ProtectedRoute>
          }
        />

        {/* WEATHER */}

        <Route
          path="/weather"
          element={
            <ProtectedRoute>

              <WeatherPage />

            </ProtectedRoute>
          }
        />

        {/* CROP PRICES */}

        <Route
          path="/crop-prices"
          element={
            <ProtectedRoute>

              <CropPricesPage />

            </ProtectedRoute>
          }
        />

        {/* MANDI */}

        <Route
          path="/mandis"
          element={
            <ProtectedRoute>

              <MandiPage />

            </ProtectedRoute>
          }
        />

        {/* AI */}

        <Route
          path="/ai"
          element={
            <ProtectedRoute>

              <AIRecommendationPage />

            </ProtectedRoute>
          }
        />

        {/* DISEASE */}

        <Route
          path="/disease"
          element={
            <ProtectedRoute>

              <DiseaseDetectionPage />

            </ProtectedRoute>
          }
        />

        {/* PROFILE */}

        <Route
          path="/profile"
          element={
            <ProtectedRoute>

              <FarmerProfilePage />

            </ProtectedRoute>
          }
        />

        {/* INVALID ROUTES */}

        <Route
          path="*"
          element={
            <Navigate
              to="/"
              replace
            />
          }
        />

      </Routes>

    </BrowserRouter>
  );
}

export default App;