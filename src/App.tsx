import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import MainLayout from './layouts/MainLayout';
import LoginScreen from './screens/auth/LoginScreen';
import SignupScreen from './screens/auth/SignupScreen';
import OTPScreen from './screens/auth/OTPScreen';
import ExploreShopsScreen from './screens/main/ExploreShopsScreen';
import ShopDetailsScreen from './screens/main/ShopDetailsScreen';
import BookingHistoryScreen from './screens/main/BookingHistoryScreen';
import BookingSuccessScreen from './screens/main/BookingSuccessScreen';
import UserProfileScreen from './screens/main/UserProfileScreen';

function App() {
  return (
    <AuthProvider>
      <Router>
        <div className="min-h-screen bg-background">
          <Routes>
            <Route path="/" element={<Navigate to="/explore" replace />} />
            
            {/* Auth Routes (no global layout wrapper) */}
            <Route path="/login" element={<LoginScreen />} />
            <Route path="/signup" element={<SignupScreen />} />
            <Route path="/otp" element={<OTPScreen />} />
            
            {/* Main App Routes wrapped in MainLayout */}
            <Route element={<MainLayout />}>
              <Route path="/explore" element={<ExploreShopsScreen />} />
              <Route path="/shop/:id" element={<ShopDetailsScreen />} />
              <Route path="/success" element={<BookingSuccessScreen />} />
              <Route path="/history" element={<BookingHistoryScreen />} />
              <Route path="/profile" element={<UserProfileScreen />} />
            </Route>
            
          </Routes>
        </div>
      </Router>
    </AuthProvider>
  );
}

export default App;
