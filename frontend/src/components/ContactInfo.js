import { FaEnvelopeOpenText, FaPhoneAlt,FaMapMarkerAlt } from "react-icons/fa";

const ContactInfo = () => {

    return (

        <div className="col-12 col-md-6">

            <div className="card border border-4 border-success w-100 h-60">

                <div className="card-body d-flex flex-column align-items-start text-light bg-success">

                    {/* Titre */}
                    <h3 className="card-title fw-bold d-inline-block border-bottom border-4 pb-2 mb-5">
                        Mes infos
                    </h3>

                    <div className="card-text d-flex flex-column align-items-start">

                        <p className="justif-text">
                            Vous avez une ou des questions 1 ?
                        </p>

                        <p className="justif-text">
                            Vous avez une ou des questions 2 ?
                        </p>

                        <p className="justif-text mb-0">
                            Suivre l'évolution de mes œuvres en cours sur les réseaux :
                        </p>

                        {/* Bloc des réseaux sociaux */}
                        <div className="d-flex flex-column align-items-start gap-3 p-3">

                            <a
                                href="mailto:dimitrifoule@gmail.com"
                                className="d-flex align-items-center text-decoration-none"
                            >

                                <FaEnvelopeOpenText style={{ fontSize: "20px", color: "#fff" }} />

                                <span className="text-light mx-2 survol-link">
                                    dimitrifoule@gmail.com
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

                        </div>

                    </div>

                </div>

            </div>

        </div>

    );

};

export default ContactInfo;