import HeroCard from "../../components/public/HeroCard";
import Construction from "../../assets/images/Construction.jpg";

const Confidence = () => {

    return (

        <>
            {/* Hero Section */}
            <HeroCard
                titre1="Politique de confidentialité"
                showButtonLink={false}
            />

            <section className="my-5 text-center">

                <div className="container my-5 d-flex flex-column align-items-center justify-content-center">
                    
                    <img
                        src={Construction}
                        alt="Erreur"
                        className="img-fluid mb-4"
                        style={{ width: "auto", height: "auto" }}
                    />

                    {/* Titre */}
                    <h1 className="my-3 fw-bold" style={{fontSize: "50px"}}>Page en cours de construction...</h1>


                </div>

            </section>
        </>

    );

};

export default Confidence;