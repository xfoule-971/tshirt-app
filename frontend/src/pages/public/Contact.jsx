import HeroCard from "../../components/public/HeroCard";
import ContactInfo from "../../components/public/ContactInfo";
import ContactForm from "../../components/public/ContactForm";

const Contact = () => {

    return (

        <>

            <HeroCard
                titre1="Contact"
                titre2="Réponse rapide"
                showButtonLink={false}
            />

            <section className="container my-5 p-3">
                <div className="row g-4">
                    <ContactInfo />

                    <ContactForm />
                </div>
            </section>
        </>

    );

};

export default Contact;