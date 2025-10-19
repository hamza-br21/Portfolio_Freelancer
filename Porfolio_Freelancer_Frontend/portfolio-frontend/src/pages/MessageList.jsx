import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import securedApi from '../api/securedApi'; 

const MessageList = () => {
    const navigate = useNavigate();
    const [messages, setMessages] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    // Fonction pour charger les messages depuis l'API
    const fetchMessages = async () => {
        setLoading(true);
        setError(null);
        try {
            // Appel sécurisé à l'API GET /api/messages
            const response = await securedApi.get('/messages'); 
            setMessages(response.data);
        } catch (err) {
            console.error('Erreur lors du chargement des messages:', err);
            // Si le token est expiré ou invalide, l'API renverra 401/403
            setError("Impossible de charger les messages. Veuillez vous reconnecter.");
        } finally {
            setLoading(false);
        }
    };
    
    useEffect(() => {
        fetchMessages();
    }, []);


    // NOUVELLE FONCTION : Marquer un message comme lu/non lu
    const handleMarkAsRead = async (messageId, currentStatus) => {
        try {
            const newStatus = !currentStatus;
            
            // Appel PUT à un nouvel endpoint du backend pour basculer l'état
            // EXEMPLE d'API : PUT /api/messages/{id}/read
            await securedApi.put(`/messages/${messageId}/read`, { isRead: newStatus }); 

            // Mise à jour de l'état local pour rafraîchir l'affichage instantanément
            setMessages(messages.map(msg => 
                msg.id === messageId ? { ...msg, isRead: newStatus } : msg
            ));

        } catch (err) {
            console.error("Erreur lors de la mise à jour du statut:", err);
            setError("Échec de la mise à jour du statut de lecture.");
        }
    };

    const handleDelete = async (id) => {
        if (window.confirm("Êtes-vous sûr de vouloir supprimer ce message ?")) {
            try {
                // Appel sécurisé à l'API DELETE /api/messages/{id}
                await securedApi.delete(`/messages/${id}`); 
                alert("Message supprimé.");
                // Filtrer la liste dans l'état local pour mettre à jour l'affichage
                setMessages(messages.filter(msg => msg.id !== id));
            } catch (err) {
                console.error("Erreur lors de la suppression:", err);
                setError("Échec de la suppression.");
            }
        }
    };

    if (loading) {
        return <div style={{ padding: '20px' }}>Chargement des messages...</div>;
    }

    if (error) {
        return <div style={{ padding: '20px', color: 'red' }}>Erreur : {error}</div>;
    }
    
    return (
        <div style={{ padding: '20px', maxWidth: '1000px', margin: '0 auto' }}>
            <h2>Liste des Messages de Contact ({messages.length})</h2>
            <button onClick={() => navigate('/admin/dashboard')}>Retour au Tableau de Bord</button>
            <hr />

            {messages.length === 0 ? (
                <p>Aucun message reçu pour l'instant.</p>
            ) : (
                <div className="message-list">
                    {messages.map(message => (
                        <div 
                            key={message.id} 
                            style={{ 
                                border: '1px solid #ddd', 
                                padding: '15px', 
                                marginBottom: '15px',
                                borderRadius: '5px'
                            }}
                        >
                            {/* Assurez-vous que l'entité Message du backend a ces champs */}
                            <strong>De: {message.nameClient}</strong> ({message.emailClient})
                            
                            <span style={{ float: 'right', color: '#666', fontSize: '0.9em' }}>
                                Reçu le: {new Date(message.createdAt).toLocaleDateString()}
                            </span>
                            <p style={{ marginTop: '5px', fontWeight: 'bold' }}>Objet: {message.subject}</p>
                            <p style={{ whiteSpace: 'pre-wrap', borderLeft: '3px solid #007bff', paddingLeft: '10px' }}>
                                {message.message}
                            </p>
                            {/* BOUTON MARQUER COMME LU/NON LU */}
                            <button 
                                onClick={() => handleMarkAsRead(message.id, message.isRead)} 
                                style={{ 
                                    backgroundColor: message.isRead ? '#ffc107' : '#28a745', 
                                    color: 'white', 
                                    border: 'none', 
                                    padding: '5px 10px', 
                                    cursor: 'pointer',
                                    marginRight: '10px'
                                }}
                            >
                                {message.isRead ? 'Marquer comme Non Lu' : 'Marquer comme Lu'}
                            </button>
                            <button onClick={() => handleDelete(message.id)} style={{ backgroundColor: 'red', color: 'white', border: 'none', padding: '5px 10px', cursor: 'pointer' }}>
                                Supprimer
                            </button>
                        </div>
                    ))}
                </div>
            )}
        </div>
    );
};

export default MessageList;