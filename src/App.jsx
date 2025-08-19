import { Route, Routes, Navigate } from 'react-router-dom';
import './App.css';
import "./index.css";
import Dashboard from './Components/Dashboard';
import React from 'react';
import BookModal from './Components/BookModal';
import Login from './Components/Login';
import { ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import { useSelector } from 'react-redux';

// PrivateRoute component
const PrivateRoute = ({ children }) => {
  const user = useSelector((state) => state.auth.user);
  return user ? children : <Navigate to="/" replace />;
};

function App() {
  return (
    <>
      <Routes>
        <Route path='/' element={<Login />} />
        <Route 
          path='/dashboard' 
          element={
            <PrivateRoute>
              <Dashboard />
            </PrivateRoute>
          } 
        />
        <Route 
          path='/modal' 
          element={
            <PrivateRoute>
              <BookModal />
            </PrivateRoute>
          } 
        />
      </Routes>
      <ToastContainer position="top-right" autoClose={2000} />
    </>
  );
}

export default App;
