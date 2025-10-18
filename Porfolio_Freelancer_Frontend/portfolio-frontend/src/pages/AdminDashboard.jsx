import React, { useState, useEffect } from 'react';
import securedApi from '../api/securedApi';
import { useAuth } from '../contexts/AuthContext';

import { useNavigate } from 'react-router-dom';
import { Link } from 'react-router-dom';
/*
You use navigate() to redirect after un clic ou une action admin (edit, delete, etc.).
You use <Link> for liens dans le tableau ou la barre de navigation (ex: “Voir les messages”).
*/ 

const AdminDashboard = () => {
    const navigate = useNavigate();
    const [projets, setProjets] = useState([]);
    const [messagesCount, setMessagesCount] = useState(0);
    const [loading, setLoading] = useState(true);
    const { logout } = useAuth();

    useEffect(() => {
        fetchData();
    }, []);

    const fetchData = async () => {
        try {
            // Récupérer les projets
            const projetsResponse = await securedApi.get('/projets');
            setProjets(projetsResponse.data);

            // Récupérer les messages(pour le compte)  (exemple de GET sécurisé)
            const messagesResponse = await securedApi.get('/messages'); // GET /api/messages
            setMessagesCount(messagesResponse.data.length);

        } catch (error) {
            console.error("Erreur de récupération des données admin:", error);
            // Si l'erreur est 401/403 (Token expiré), on déconnecte l'utilisateur
            if (error.response && (error.response.status === 401 || error.response.status === 403)) {
                logout();
            }
        }finally {
            setLoading(false);
        }
    };

    const handleDelete = async (id) => {
        if (!window.confirm("Êtes-vous sûr de vouloir supprimer ce projet ?")) return;

        try {
            await securedApi.delete(`/projets/${id}`); // DELETE /api/projets/{id}
            alert("Projet supprimé avec succès !");
            //fetchData(); // Rafraîchir la liste
            // Mettre à jour la liste sans recharger la page
                setProjets(projets.filter(p => p.id !== id));
        } catch (error) {
            console.error("Erreur de suppression:", error);
            alert("Erreur lors de la suppression du projet.");
        } finally {
                  // re-synchroniser pour être sûr (optionnel selon coût)
                    fetchData();
  }
    };

    return (
        <div className="admin-dashboard">
            <h2>Tableau de Bord Admin</h2>
            <button onClick={logout}>Déconnexion</button>
            
            <p>Vous avez <strong>{messagesCount}</strong> messages reçus. <Link to="/admin/messages">Voir les messages</Link></p>
            
            <hr />
            
            <h3>Gestion des Projets</h3>

            {/* <Link to="/admin/projets/new"><button>+ Ajouter un nouveau projet</button></Link>*/}
          
             <button onClick={() => navigate('/admin/projets/new')}>+ Ajouter un nouveau projet</button>

             {/* Affichage de la liste des projets */}
              <h4>Liste des Projets ({projets.length})</h4>
              <div style={{ marginTop: '20px' }}>
                {projets.length === 0 ? (
                    <p>Aucun projet n'a été créé pour l'instant.</p>
                ) : (
                    <ul>
                        {projets.map(projet => (
                            <li key={projet.id} style={{ border: '1px solid #ccc', margin: '10px 0', padding: '10px' }}>
                                <h4>{projet.title}</h4>
                                <p>{projet.shortDescription}</p>
                                <button onClick={() => navigate(`/admin/projets/edit/${projet.id}`)}>Modifier</button>
                                <button onClick={() => handleDelete(projet.id)} style={{ marginLeft: '10px' }}>Supprimer</button>
                            </li>
                        ))}
                    </ul>

                )}
             </div>

                {/*
                    <table style={{ width: '100%', marginTop: '20px' }}>
                <thead>
                    <tr><th>Titre</th><th>Actions</th></tr>
                </thead>
                <tbody>
                    {projets.map(projet => (
                        <tr key={projet.id}>
                            <td>{projet.title}</td>
                            <td>
                                <Link to={`/admin/projets/edit/${projet.id}`}>Modifier</Link> |
                                <button onClick={() => handleDelete(projet.id)} style={{ marginLeft: '10px' }}>Supprimer</button>
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>
                    */} 

            
        </div>
    );
};

export default AdminDashboard;