import FaqCard from "../../components/public/FaqCard";
import FeatureCard from "../../components/public/FeatureCard";
import HeroCard from "../../components/public/HeroCard";
import SchoolStrip from "../../components/public/SchoolStrip";

const Home = () => {

    return (

        <>

            <HeroCard
                titre1="Votre t-shirt scolaire sur mesure"
                titre2="Imprimé localement en Guadeloupe"
                showButtonLink= {true} 
            />

            <SchoolStrip />

            <FeatureCard />

            <FaqCard />
        </>

    );

};

export default Home;