import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'

// Dans src/main.jsx (ou App.jsx si vous utilisez create-react-app)
import React from 'react';
import ReactDOM from 'react-dom/client';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import AuthProvider from './contexts/AuthContext';
import ProtectedRoute from './components/ProtectedRoute';

import HomePage from './pages/HomePage';
import ContactPage from './pages/ContactPage';
import AdminLogin from './pages/AdminLogin';
import AdminDashboard from './pages/AdminDashboard';
// Importez vos autres composants (Header, Footer, MessageList, ProjectForm, etc.)
import ProjectForm from './pages/ProjectForm'; 
import MessageList from './pages/MessageList';

// La correction se trouve ici.
function App() {
    return (
        // 1. Le Router DOIT être le wrapper le plus à l'extérieur
        <Router>
            {/* 2. L'AuthProvider (qui utilise useNavigate) doit être DANS le Router */}
            <AuthProvider>
                {/* <Header /> */}
                <Routes>
                    {/* Routes publiques */}
                    <Route path="/" element={<HomePage />} />
                    <Route path="/contact" element={<ContactPage />} />
                    <Route path="/admin/login" element={<AdminLogin />} />

              
                    {/* Routes sécurisées (qui utilisent aussi l'AuthContext) */}
                    <Route element={<ProtectedRoute />}>
                        <Route path="/admin/dashboard" element={<AdminDashboard />} />
                        
                   {/* Remplacer le div de test par le composant MessageList 
                   <Route path="/admin/messages" element={<div style={{ padding: '20px' }}>Liste des messages ici...</div>} />*/}
                  
                  <Route path="/admin/messages" element={<MessageList />} />                   
                   
                   {/* ... autres routes admin ... */}
                    
                {/* ROUTE D'AJOUT ET MODIFICATION */}
                        <Route path="/admin/projets/new" element={<ProjectForm />} />

                        {/* je vais faire un simple div pour tester normalemt on peut remplacer par le vrai composant <ProjectForm /> plus tard
                           <Route path="/admin/projets/new" element={<ProjectForm />} />
                        */}
                         {/*<Route path="/admin/projets/new" element={<div style={{ padding: '20px' }}>Formulaire de création de projet ici...</div>} />*/}
                       

    
                        
                {/* Pour la modification, on passe l'ID du projet */}
                        <Route path="/admin/projets/edit/:id" element={<ProjectForm />} /> 

                        {/* simple div pour tester normalemt on peut remplacer par le vrai composant plus tard
                        {/*<Route path="/admin/projets/edit/:id" element={<ProjectForm />} />
                        */}
                        {/*<Route path="/admin/projets/edit/:id" element={<div style={{ padding: '20px' }}>Formulaire d'édition de projet ici...</div>} />*/}
                    
                   
                   
                   
                    </Route>
                    
                    <Route path="*" element={<h1>404 - Page non trouvée</h1>} />
                </Routes>
                {/* <Footer /> */}
            </AuthProvider>
        </Router>
    );
}

export default App;