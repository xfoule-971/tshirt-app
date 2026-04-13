import { Link } from "react-router-dom";

import HeroCard from "../../components/public/HeroCard";
import Mistake from "../../assets/images/Mistake.jpg";

const Error = () => {

    return (

        <>
            {/* Hero Section */}
            <HeroCard
                titre1="Erreur 404"
                showButtonLink={false}
            />

            <section className="my-5 text-center">

                <div className="container my-5 d-flex flex-column align-items-center justify-content-center">
                    
                    <img
                        src={Mistake}
                        alt="Erreur"
                        className="img-fluid mb-4"
                        style={{ width: "auto", height: "auto" }}
                    />

                    {/* Titre */}
                    <h1 className="my-3 fw-bold" style={{fontSize: "50px"}}>La page que vous avez demandée est introuvable</h1>

                    <p className="fw-semibold" style={{fontSize: "25px"}}>
                        Ou a peut-être été supprimée
                    </p>

                    {/* Bouton vers accueil*/}
                    <Link 
                        to="/"
                        className="btn btn-success text-light text-uppercase fw-bold px-4 survol-btn"
                    >
                        Retour à l'accueil
                    </Link>

                </div>

            </section>
        </>

    );

};

export default Error;