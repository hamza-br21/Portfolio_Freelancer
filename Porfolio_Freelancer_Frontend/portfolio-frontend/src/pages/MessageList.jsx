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
            const response = await securedApi.get('/messages'); 
            
            //  NORMALISATION DES DONNÉES EN BOOLÉEN STRICT
            const data = response.data.map(msg => ({
                ...msg,
                // Assure que isRead est un booléen strict pour le JSX
                isRead: msg.isRead === true || msg.isRead === 'true', 
            }));
            
                 /*console.log('Valeur brute de isRead:', response.data.map(m => ({
                     id: m.id, 
                     isRead: m.isRead, 
                       type: typeof m.isRead
                      })));*/

            setMessages(data);
            
        } catch (err) {
            console.error('Erreur lors du chargement des messages:', err);
            setError("Impossible de charger les messages. Veuillez vous reconnecter.");
        } finally {
            setLoading(false);
        }
    };
    
    useEffect(() => {
        fetchMessages();
    }, []);


    // Mise à jour de l'état local + Appel PUT
    const handleMarkAsRead = async (messageId, currentStatus) => {
        try {
            const newStatus = !currentStatus;
            
            await securedApi.put(`/messages/${messageId}/read`, { isRead: newStatus }); 

            // Mise à jour de l'état local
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
                await securedApi.delete(`/messages/${id}`); 
                alert("Message supprimé.");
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
                    {messages.map(message => {
                        
                        // ✅ CORRECTION : Déclarer la variable LECTURE dans le scope de la fonction map
                        const isReadStatus = message.isRead; 
                        
                        return (
                            <div 
                                key={message.id} 
                                style={{ 
                                    border: '1px solid #ddd', 
                                    padding: '15px', 
                                    marginBottom: '15px',
                                    borderRadius: '5px',
                                    // Utiliser la variable locale pour les styles
                                    backgroundColor: isReadStatus ? '#f0f0f0' : 'white', 
                                }}
                            >
                                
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
                                    // Utiliser le statut local normalisé
                                    onClick={() => handleMarkAsRead(message.id, isReadStatus)} 
                                    style={{ 
                                        backgroundColor: isReadStatus ? '#ffc107' : '#28a745', 
                                        color: 'white', 
                                        border: 'none', 
                                        padding: '5px 10px', 
                                        cursor: 'pointer',
                                        marginRight: '10px'
                                    }}
                                >
                                    {isReadStatus ? 'Marquer comme Non Lu' : 'Marquer comme Lu'}
                                </button>
                                
                                {/* VÉRIFICATION STATUT VISUEL FINAL */}
                                <div style={{ color: isReadStatus ? 'purple' : 'gray' }}>
                                    STATUT: {isReadStatus ? 'LU (TRUE)' : 'NON LU (FALSE)'}
                                </div>
                                
                                <button onClick={() => handleDelete(message.id)} style={{ backgroundColor: 'red', color: 'white', border: 'none', padding: '5px 10px', cursor: 'pointer' }}>
                                    Supprimer
                                </button>
                            </div>
                        ); // Fin du return du map
                    })}
                </div>
            )}
        </div>
    );
};

export default MessageList;