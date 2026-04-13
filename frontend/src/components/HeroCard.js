import { Link } from "react-router-dom";

const HeroCard = ({ titre1, titre2, showButtonLink = true }) => {

    return (

        <div className="d-flex flex-column align-items-center text-center bg-primary-subtle px-2 py-5" style={{ zIndex: '1'}}>

            {/* Titre principal */}
            <h1 className="text-light fw-bold mt-5" style={{ fontSize : '46px', zIndex: '2'}}>
                {titre1}
            </h1>

            {/* Sous-conteneur pour le sous-titre et le bouton */}
            <div className="d-flex flex-column align-items-center text-center" style={{ zIndex: '2'}}>

                {/* Sous-titre */}
                <h2 className="text-light fw-bold mb-5" style={{ fontSize : '26px'}}>
                    {titre2}
                </h2>

                {/* Bouton commander si vrai*/}
                <div className="d-flex flex-column align-items-center">

                    {showButtonLink &&(

                        <Link
                            to="/commander/:ecoleId?"
                            className="btn btn-success text-uppercase text-light fw-bold survol-btn"
                        >
                            Commander maintenant
                        </Link>
                    )};
                    
                </div>

            </div>

        </div>
        
    );

};

export default HeroCard;