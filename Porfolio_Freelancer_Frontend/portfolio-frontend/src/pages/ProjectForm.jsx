import React, { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
// Assurez-vous d'importer votre instance Axios configurée pour inclure le JWT
import  securedApi  from '../api/securedApi'; 
// Si vous n'avez pas de 'securedApi', utilisez 'axios' et ajoutez l'en-tête d'autorisation manuellement

const ProjectForm = ({ projectToEdit }) => {
    const navigate = useNavigate();

    //Récupérer l'ID depuis l'URL (si présent)
    const { id } = useParams();

    //Déterminer si nous sommes en mode édition
    const isEditing = !!id; // On utilise maintenant l'ID de l'URL pour déterminer le mode

    // Initialisation de l'état du formulaire
    const [projet, setProjet] = useState(
        projectToEdit || { // Utilise les données existantes si on modifie, sinon crée un objet vide
            title: '',
            shortDescription: '',
            description: '',
            coverImageUrl: '',
            projectUrl: '',
            // Remarque: La gestion des 'images' est plus complexe et sera simplifiée pour l'instant.
        }
    );
    const [loading, setLoading] = useState(isEditing); // Charger si on est en mode édition
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [error, setError] = useState(null);

    // 2. Charger les données du projet existant si nous sommes en mode édition
    useEffect(() => {
        if (isEditing) {
            const fetchProject = async () => {
                try {
                    // On utilise l'ID de l'URL
                    const response = await securedApi.get(`/projets/${id}`); 
                    setProjet(response.data);
                } catch (err) {
                    console.error("Erreur lors du chargement du projet:", err);
                    setError("Impossible de charger le projet. Vérifiez l'ID.");
                } finally {
                    setLoading(false);
                }
            };
            fetchProject();
        }
    }, [id, isEditing]); // Dépendance à l'ID et isEditing

        //isEditing = !!projectToEdit;
    //deja seccuredApi a comme url de base /api donc pas besoin de le rajouter
   // const apiUrl = isEditing ? `/api/projets/${projet.id}` : '/api/projets';  XXX nooon
   const apiUrl = isEditing ? `/projets/${projet.id}` : '/projets'; //oui sans /api
    const httpMethod = isEditing ? 'PUT' : 'POST';

    const handleChange = (e) => {
        const { name, value } = e.target;
        setProjet(prev => ({ ...prev, [name]: value }));
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setIsSubmitting(true);
        setError(null);

        try {
            let response;
            
            // L'appel à l'API via securedApi inclura automatiquement le token JWT
            if (isEditing) {
                response = await securedApi.put(apiUrl, projet);
               
            } else {
                response = await securedApi.post(apiUrl, projet);
              
            }

            alert(`Projet ${isEditing ? 'mis à jour' : 'créé'} avec succès!`);
            
            // Rediriger vers le tableau de bord après succès
            navigate('/admin/dashboard'); 
            
        } catch (err) {
            console.error('Erreur lors de la soumission du projet:', err);
            // Si le statut est 403 ou 401, il y a un problème de permission
            if (err.response && (err.response.status === 403 || err.response.status === 401)) {
                setError("Permission refusée. Vérifiez que vous êtes connecté en tant qu'ADMIN.");
            } else {
                setError(`Erreur serveur: ${err.message || 'La soumission a échoué.'}`);
            }
        } finally {
            setIsSubmitting(false);
        }
    };

    return (
        <div style={{ padding: '20px', maxWidth: '800px', margin: '0 auto' }}>
            <h2>{isEditing ? 'Modifier le Projet' : 'Ajouter un Nouveau Projet'}</h2>
            
            {error && <p style={{ color: 'red' }}>{error}</p>}
            
            <form onSubmit={handleSubmit}>
                
                {/* Champ Titre */}
                <div>
                    <label>Titre:</label>
                    <input
                        type="text"
                        name="title"
                        value={projet.title}
                        onChange={handleChange}
                        required
                    />
                </div>
                
                {/* Champ Description Courte */}
                <div>
                    <label>Description Courte (Max 255 chars):</label>
                    <input
                        type="text"
                        name="shortDescription"
                        value={projet.shortDescription}
                        onChange={handleChange}
                        maxLength="255"
                        required
                    />
                </div>

                {/* Champ Description Longue */}
                <div>
                    <label>Description Détaillée:</label>
                    <textarea
                        name="description"
                        value={projet.description}
                        onChange={handleChange}
                        rows="5"
                        required
                    />
                </div>
                
                {/* Champ URL Image de Couverture */}
                <div>
                    <label>URL de l'Image de Couverture:</label>
                    <input
                        type="url"
                        name="coverImageUrl"
                        value={projet.coverImageUrl}
                        onChange={handleChange}
                        required
                    />
                </div>
                
                {/* Champ URL du Projet Live */}
                <div>
                    <label>URL du Projet Live (Optionnel):</label>
                    <input
                        type="url"
                        name="projectUrl"
                        value={projet.projectUrl}
                        onChange={handleChange}
                    />
                </div>
                
                <button type="submit" disabled={isSubmitting}>
                    {isSubmitting ? 'Soumission...' : (isEditing ? 'Mettre à Jour le Projet' : 'Créer le Projet')}
                </button>
                <button type="button" onClick={() => navigate('/admin/dashboard')}>Annuler</button>
            </form>
        </div>
    );
};

export default ProjectForm;
