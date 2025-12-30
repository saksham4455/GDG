import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { Landing } from './pages/Landing';
import { Consent } from './pages/Consent';
import { Auth } from './pages/Auth';
import { CheckIn } from './pages/CheckIn';
import { Dashboard } from './pages/Dashboard';
import { Intervention } from './pages/Intervention';
import { Profile } from './pages/Profile';

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Landing />} />
        <Route path="/consent" element={<Consent />} />
        <Route path="/auth" element={<Auth />} />
        <Route path="/check-in" element={<CheckIn />} />
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/intervention" element={<Intervention />} />
        <Route path="/profile" element={<Profile />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
