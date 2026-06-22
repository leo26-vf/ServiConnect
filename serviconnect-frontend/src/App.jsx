import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import Login from './pages/Login';
import Register from './pages/Register';
import Dashboard from './pages/Dashboard';
import Services from './pages/Services';
import CreateService from './pages/CreateService';
import EditService from './pages/EditService';
import Home from './pages/Home';
import Profile from './pages/Profile';
import PrestataireProfile from './pages/PrestataireProfile';
import Messages from './pages/Messages';
import Conversation from './pages/Conversation';
import Carte from './pages/Carte';


function App() {
  const isAuthenticated = !!localStorage.getItem('access_token');

  return (
    <BrowserRouter>
  <Routes>
    <Route path="/" element={<Home />} />
    <Route path="/login" element={<Login />} />
    <Route path="/register" element={<Register />} />
    
    <Route path="/dashboard" element={isAuthenticated ? <Dashboard /> : <Navigate to="/login" />} />
    <Route path="/services" element={isAuthenticated ? <Services /> : <Navigate to="/login" />} />
    <Route path="/services/create" element={isAuthenticated ? <CreateService /> : <Navigate to="/login" />} />
    <Route path="/services/edit/:id" element={isAuthenticated ? <EditService /> : <Navigate to="/login" />} />
    
    <Route path="/profile" element={isAuthenticated ? <Profile /> : <Navigate to="/login" />} />
    <Route path="/prestataire/:username" element={<PrestataireProfile />} />
    
    <Route path="/messages" element={isAuthenticated ? <Messages /> : <Navigate to="/login" />} />
    <Route path="/messages/:id" element={isAuthenticated ? <Conversation /> : <Navigate to="/login" />} />
    
    <Route path="*" element={<Navigate to="/login" />} />

    <Route path="/carte" element={isAuthenticated ? <Carte /> : <Navigate to="/login" />} />
    
  </Routes>
</BrowserRouter>
  );
}

export default App;