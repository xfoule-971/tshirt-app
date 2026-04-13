import HeroCard from "../components/HeroCard";

import FaqCard from "../components/FaqCard";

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