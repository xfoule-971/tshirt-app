import FaqCard from "../components/FaqCard";
import FeatureCard from "../components/FeatureCard";
import HeroCard from "../components/HeroCard";
import SchoolStrip from "../components/SchoolStrip";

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