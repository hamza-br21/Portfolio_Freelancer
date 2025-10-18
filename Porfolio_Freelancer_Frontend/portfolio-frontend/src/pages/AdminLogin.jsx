import React, { useState } from 'react';
import { useAuth } from '../contexts/AuthContext';

const AdminLogin = () => {
    const [username, setUsername] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError] = useState('');
    const { login } = useAuth(); // Utilisation de la fonction login du contexte

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError('');
        try {
            await login(username, password);
            // La redirection se fait dans AuthContext.jsx après succès
        } catch (err) {
            setError(err.message || 'Échec de la connexion. Vérifiez vos identifiants.');
        }
    };

    return (
        <div className="login-container">
            <h1>Connexion Admin</h1>
            <form onSubmit={handleSubmit}>
                <input type="text" placeholder="Nom d'utilisateur" value={username} onChange={(e) => setUsername(e.target.value)} required />
                <input type="password" placeholder="Mot de passe" value={password} onChange={(e) => setPassword(e.target.value)} required />
                <button type="submit">Se connecter</button>
            </form>
            {error && <p style={{ color: 'red' }}>{error}</p>}
        </div>
    );
};

export default AdminLogin;