import { NavLink } from "react-router-dom";
import {

    FaFacebookF,
    FaInstagram,
    FaTiktok,
    FaMapMarkerAlt,
    FaPhoneAlt,
    FaEnvelopeOpenText

} from "react-icons/fa";
import { AiOutlineCopyright } from "react-icons/ai";
import Logo from "../../assets/icons/logo.jpg";

const Footer = () => {

    return (

        <footer className="text-light pt-3 bg-primary">

            <div className="container p-4">

                <div className="row gy-5 justify-content-between">

                    {/* BLOC LOGO */}
                    <div className="col-12 col-md-6 col-lg-3 d-flex flex-column align-items-center text-center">

                        <img src={Logo} alt="logo d'océane" 
                        className="rounded-circle border border-1 mb-3" 
                        style={{width: "200px"}}
                        />

                        <p className="small w-75">
                            
                        </p>

                    </div>

                    {/* BLOC PLAN DU SITE */}
                    <div className="col-12 col-md-3">

                        <h4 className="fw-bold mb-4">Plan du site</h4>

                        <div className="d-flex flex-column gap-2">
                            
                            {[
                                { to: "/", label: "Accueil" },
                                { to: "/commander", label: "Commander" },
                                { to: "/help", label: "Aide / FAQ" },
                                { to: "/contact", label: "Page contact" },
                            ].map((link) => (

                                <div key={link.to}>

                                    <NavLink
                                        to={link.to}
                                        className="text-decoration-none text-light survol-link"
                                    >
                                        {link.label}
                                    </NavLink>

                                </div>

                            ))}

                        </div>

                    </div>

                    {/* BLOC CONTACT */}
                    <div className="col-12 col-md-6 col-lg-3">

                        <h4 className="fw-bold mb-4">Contact</h4>

                        <div className="d-flex flex-column gap-3">

                            <a
                                href="https://www.google.com"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="d-flex align-items-center text-decoration-none"
                            >

                                <FaMapMarkerAlt style={{ fontSize: "20px", color: "#fff" }} />

                                <span className="text-light mx-2 survol-link">
                                    Adresse société
                                </span>

                            </a>

                            <a
                                href="tel:+590690728278"
                                className="d-flex align-items-center text-decoration-none"
                            >

                                <FaPhoneAlt style={{ fontSize: "20px", color: "#fff" }} />

                                <span className="text-light mx-2 survol-link">
                                    0690 72 82 78
                                </span>

                            </a>

                            <a
                                href="mailto:dimitrifoule@gmail.com"
                                className="d-flex align-items-center text-decoration-none"
                            >

                                <FaEnvelopeOpenText style={{ fontSize: "20px", color: "#fff" }} />

                                <span className="text-light mx-2 survol-link">
                                    dimitrifoule@gmail.com
                                </span>

                            </a>

                        </div>

                    </div>

                    {/* BLOC RESEAUX */}
                    <div className="col-12 col-md-6 col-lg-3">

                        <h4 className="fw-bold mb-3">Suivez moi</h4>

                        <div className="d-flex gap-3 survol-social">

                            <a
                                href="https://facebook.com"
                                target="_blank"
                                rel="noopener noreferrer"
                                style={{ fontSize: "32px", color: "#fff" }}
                            >
                                <FaFacebookF />
                            </a>

                            <a
                                href="https://www.instagram.com"
                                target="_blank"
                                rel="noopener noreferrer"
                                style={{ fontSize: "32px", color: "#fff" }}
                            >
                                <FaInstagram />
                            </a>

                            <a
                                href="https://www.tiktok.com"
                                target="_blank"
                                rel="noopener noreferrer"
                                style={{ fontSize: "32px", color: "#fff" }}
                            >
                                <FaTiktok />
                            </a>

                        </div>

                    </div>

                </div>

            </div>

            {/* Ligne séparation */}
            <hr className="border-light opacity-100 mt-4" />

            {/* Liens légaux */}
            <div className="container text-center mb-3">

                <div className="d-flex justify-content-around flex-wrap">

                    <NavLink
                        to="/mentions-legales"
                        className="text-decoration-none text-light survol-link"
                    >
                        Mentions légales
                    </NavLink>

                    <NavLink
                        to="/confidentialite"
                        className="text-decoration-none text-light survol-link"
                    >
                        Politique de confidentialité
                    </NavLink>

                    <NavLink
                        to="/cookies"
                        className="text-decoration-none text-light survol-link"
                    >
                        Politique des cookies
                    </NavLink>

                </div>

            </div>

            {/* COPYRIGHT */}
            <div className="bg-light py-2 text-center small text-dark fw-semibold">

                <AiOutlineCopyright /> {new Date().getFullYear()} Bacchus — Tous droits réservés

            </div>

        </footer>

    );
    
};

export default Footer;