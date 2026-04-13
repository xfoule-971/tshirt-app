import { useState } from "react";
import { useGoogleReCaptcha } from "react-google-recaptcha-v3";
import { API_URL } from "../../services/config";

const ContactForm = () => {

    const { executeRecaptcha } = useGoogleReCaptcha();

    // =========================
    // STATE FORMULAIRE
    // =========================
    const [formData, setFormData] = useState({
        nom: "",
        email: "",
        sujet: "",
        message: ""
    });

    const [loading, setLoading] = useState(false);

    // =========================
    // GESTION INPUTS
    // =========================
    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        });
    };

    // =========================
    // SUBMIT FORM
    // =========================
    const handleSubmit = async (e) => {

        e.preventDefault();

        // Vérifie que reCAPTCHA est prêt
        if (!executeRecaptcha) {
            alert("Captcha en cours de chargement...");
            return;
        }

        setLoading(true);

        try {

            // TOKEN V3 (invisible)
            const token = await executeRecaptcha("contact_form");

            const response = await fetch(`${API_URL}/api/contact`, {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify({
                    ...formData,
                    captcha: token
                })
            });

            const result = await response.json();

            if (result.success) {

                alert("Message envoyé ✅");

                // RESET FORM
                setFormData({
                    nom: "",
                    email: "",
                    sujet: "",
                    message: ""
                });

            } else {

                alert(result.message || "Erreur");

            }

        } catch (err) {

            console.error(err);
            alert("Erreur serveur");

        }

        setLoading(false);
    };

    return (

        <div className="col-12 col-md-6 rounded-2 bg-success-subtle">

            <div className="d-flex flex-column gap-4 p-4">

                {/* TITRE */}
                <div className="d-flex justify-content-start">
                    <h3 className="fw-bold border-bottom border-4 border-dark pb-2">
                        Écrivez-moi directement
                    </h3>
                </div>

                {/* FORMULAIRE */}
                <form className="row g-3" onSubmit={handleSubmit}>

                    {/* NOM */}
                    <div className="col-12">
                        <input
                            type="text"
                            name="nom"
                            placeholder="Votre nom"
                            className="form-control"
                            value={formData.nom}
                            onChange={handleChange}
                            required
                        />
                    </div>

                    {/* EMAIL */}
                    <div className="col-12">
                        <input
                            type="email"
                            name="email"
                            placeholder="Votre email"
                            className="form-control"
                            value={formData.email}
                            onChange={handleChange}
                            required
                        />
                    </div>

                    {/* SUJET */}
                    <div className="col-12">
                        <select 
                            className="form-select"
                            name="sujet"
                            value={formData.sujet}
                            onChange={handleChange}
                            required
                        >
                            <option value="">CHOISIS UN SUJET</option>
                            <option value="Question">Question générale</option>
                            <option value="Commande">Ma commande</option>
                            <option value="Partenariat">Devenir ambassadeur</option>
                        </select>
                    </div>

                    {/* MESSAGE */}
                    <div className="col-12">
                        <textarea
                            name="message"
                            placeholder="Votre message..."
                            rows="6"
                            className="form-control"
                            value={formData.message}
                            onChange={handleChange}
                            required
                        />
                    </div>

                    {/* INFO CAPTCHA (UX) */}
                    <div className="col-12">
                        <small className="text-muted">
                            Ce site est protégé par Google reCAPTCHA v3.
                        </small>
                    </div>

                    {/* BOUTON */}
                    <div className="col-12">
                        <button 
                            className="btn btn-success w-100 text-light fw-semibold text-uppercase survol-btn"
                            disabled={loading}
                        >
                            {loading ? "Envoi..." : "Envoyer votre message"}
                        </button>
                    </div>

                </form>

            </div>

        </div>

    );
};

export default ContactForm;