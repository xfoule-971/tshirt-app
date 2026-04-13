import { useNavigate } from "react-router-dom";

const AdminCard = ({ icone: Icon, titre, path }) => {

    const navigate = useNavigate();

    return (

        <div 
            className="card mx-auto d-flex flex-column align-items-center bg-success text-center gap-3 py-4 border border-4 border-primary shadow h-100 w-100" 
            style={{ maxWidth: "320px" }} 
        >

            {/* Affichage de l'icône passée en props */}
            <Icon size={48} className="text-primary" strokeWidth={2} />

            {/* Corps de la carte */}
            <div className="card-body d-flex flex-column justify-content-between w-100">

                {/* Titre de la carte */}
                <h3 className="card-title fw-bold text-white">
                    Gérer les <br /> {titre}
                </h3>

                {/* Bouton pour accéder à la page correspondante */}
                <button
                    type="button" 
                    className="btn btn-primary w-100 mt-3 text-dark text-uppercase fw-bold survol-btn shadow-sm"
                    
                    // Navigation vers la route définie dans path
                    onClick={() => navigate(path)}
                >
                    Accéder
                </button>

            </div>

        </div>

    );
    
};

export default AdminCard;