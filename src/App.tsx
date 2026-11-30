
import { BrowserRouter, Navigate, Route, Routes } from "react-router-dom";

import { AuthProvider } from "./context/AuthContext";
import ProtectedRoute from "./components/ProtectedRoute";

import { AdminLayout } from "./components/layout/AdminLayout";
import { Dashboard } from "./pages/Dashboard";
import { UsersPage } from "./pages/UsersPage";
import { DriversPage } from "./pages/DriversPage";
import { PassengersPage } from "./pages/PassengersPage";
// import { RidesPage } from "./pages/RidesPage";
// import { TrackingPage } from "./pages/TrackingPage";
// import { PaymentsPage } from "./pages/PaymentsPage";
// import { ReportsPage } from "./pages/ReportsPage";
// import { SettingsPage } from "./pages/SettingsPage";
import Login from "./pages/Login";
import { DriverDetailsPage } from "./pages/DriverDetailsPage";
import DriverRides from "./pages/DriverRides";
import { PassengersDetailsPage } from "./pages/PassengersDetailsPage";
export default function App() {
  return (
    <BrowserRouter
      future={{
        v7_startTransition: true,
        v7_relativeSplatPath: true,
      }}
    >
      <AuthProvider>
        <Routes>
          {/* Public Route */}
          <Route path="/login" element={<Login />} />

          {/* Protected Routes */}
          <Route element={<ProtectedRoute />}>
            <Route element={<AdminLayout />}>
              <Route index element={<Dashboard />} />
              <Route path="users" element={<UsersPage />} />
              <Route path="drivers" element={<DriversPage />} />
              <Route path="drivers/:id" element={<DriverDetailsPage />} />
              <Route path="passengers" element={<PassengersPage />} />
                <Route path="passengers/:id" element={<PassengersDetailsPage />} />
              {/* <Route path="rides" element={<RidesPage />} /> */}
              {/* <Route path="tracking" element={<TrackingPage />} /> */}
              {/* <Route path="payments" element={<PaymentsPage />} /> */}
              {/* <Route path="reports" element={<ReportsPage />} /> */}
              {/* <Route path="settings" element={<SettingsPage />} /> */}
              <Route path="driver-rides/:id" element={<DriverRides/>}/>
            </Route>
          </Route>

          {/* Default Route */}
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </AuthProvider>
    </BrowserRouter>
  );
}
