import HeroCard from "../../components/public/HeroCard";
import FaqCard from "../../components/public/FaqCard";

const Help = () => {

    return (

        <>
            
            <HeroCard
                titre1="Foire aux questions"
                showButtonLink={false}
            />
            
            <div className="my-5">
                <FaqCard  fullVersion="true"/>
            </div>
        </>

    );

};

export default Help;