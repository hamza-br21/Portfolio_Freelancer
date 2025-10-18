import React, { useState, useEffect } from 'react';
import publicApi from '../api/publicApi';
// Importez votre composant ProjectCard ici une fois créé
// import ProjectCard from '../components/ProjectCard'; 

const HomePage = () => {
    const [projets, setProjets] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchProjets = async () => {
            try {
                const response = await publicApi.get('/projets'); // GET /api/projets
                setProjets(response.data);
            } catch (error) {
                console.error("Erreur lors de la récupération des projets:", error);
            } finally {
                setLoading(false);
            }
        };
        fetchProjets();
    }, []);

    if (loading) return <div>Chargement du portfolio...</div>;

    return (
        <div className="container">
            <h1>Mon Portfolio</h1>
            <p>Mon nom, mon métier, mon slogan.</p>
            
            <section className="project-gallery">
                {projets.length > 0 ? (
                    projets.map(projet => (
                        // Remplacer par votre vrai composant ProjectCard
                        <div key={projet.id} className="project-card">
                            <h3>{projet.title}</h3>
                            <img src={projet.coverImageUrl} alt={projet.title} style={{ width: '100%' }} />
                            <p>{projet.shortDescription}</p>
                            {/* Lien vers page de détail ou site live */}
                        </div>
                    ))
                ) : (
                    <p>Aucun projet à afficher pour le moment.</p>
                )}
            </section>
        </div>
    );
};

export default HomePage;