import { useState } from 'react'
import React from 'react'
import './App.css'
import logo from '../src/assets/logo.png'
import { GraphProvider } from './GraphContext';
import Home from "./pages/Home";
import Visualiser from "./pages/Visualizer";
import {DashboardPage} from "./pages/DashboardPage";
import {Login} from "./pages/Login";
import {Link,BrowserRouter,Routes,Route, Navigate} from 'react-router-dom'
import {Register} from "./pages/Register";
import {SearchPage} from './pages/SearchPage'
import { Sortpage } from './pages/Sortpage';
import { TreePage } from './pages/TreePage';
import { GraphPage } from './pages/GraphPage';
import { Children } from 'react';
import Logoutbutton from './components/Logoutbutton';
function App() {

  const ProtectedRoute = ({ children }) => {
    const token = localStorage.getItem("token");
    return token ? children : <Navigate to="/login" />;
  };

  return (
    <GraphProvider>
      <BrowserRouter>
        <nav className='flex justify-between p-4 bg-gray-900 text-white'>
          <div className="flex items-center space-x-2">
            <img src={logo} className="w-10 h-10 object-contain" />
            <h1 className='font-bold text-xl'>CodeTemp</h1>
          </div>
          <div className='space-x-4'>
            <Link to="/">Home</Link>
            <Link to="/visualiser">Visualiser</Link>
            <Link to="/dashboard">Dashboard</Link>
            <Link to="/login">Login</Link>      
            <Link to="/register">Register</Link>
            <Logoutbutton/>
          </div>
        </nav>

        <Routes>
          {/* PUBLIC ROUTES */}
          <Route path="/" element={<Home />} />
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />

          {/* PROTECTED ROUTES */}
          <Route
            path="/visualiser"
            element={
              <ProtectedRoute>
                <Visualiser />
              </ProtectedRoute>
            }
          />

          <Route
            path="/dashboard"
            element={
              <ProtectedRoute>
                <DashboardPage />
              </ProtectedRoute>
            }
          />
          <Route
            path="/visualiser/search"
            element={
              <ProtectedRoute>
                <SearchPage />
              </ProtectedRoute>
            }
          />

          <Route
            path="/visualiser/sorting"
            element={
              <ProtectedRoute>
                <Sortpage />
              </ProtectedRoute>
            }
          />

          <Route
            path="/visualiser/Tree"
            element={
              <ProtectedRoute>
                <TreePage />
              </ProtectedRoute>
            }
          />

          <Route
            path="/visualiser/graph"
            element={
              <ProtectedRoute>
                <GraphPage />
              </ProtectedRoute>
            }
          />
        </Routes>

      </BrowserRouter>
    </GraphProvider>
  );
}

export default App
