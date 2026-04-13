import { NavLink } from "react-router-dom";
import Logo from "../../assets/icons/logo.jpg";

const Navigation = () => {

    // Tableau des liens de navigation (hors contact)
    const links = [

        { to: "/commander", label: "Commander" },
        { to: "/help", label: "Aide / FAQ" },

    ];

    return (

        <nav className="navbar navbar-expand-lg navbar-dark px-5 py-3 bg-primary fixed-top">

            <div className="container-fluid">

                {/* LOGO cliquable (redirige vers accueil) */}
                <NavLink to="/" className="navbar-brand text-uppercase">

                    <img 
                        src={Logo} 
                        alt="logo bacchus" 
                        className="border border-1 mb-3" 
                        style={{width: "100px"}}
                    />

                </NavLink>

                {/* Bouton menu mobile (hamburger) */}
                <button
                    className="navbar-toggler border boder-light border-2"
                    type="button"
                    data-bs-toggle="collapse"
                    data-bs-target="#navbarToggler"
                    aria-controls="navbarToggler"
                    aria-expanded="false"
                    aria-label="Toggle navigation"
                >

                    <span className="navbar-toggler-icon"></span>

                </button>

                {/* Contenu du menu (collapse sur mobile) */}
                <div className="collapse navbar-collapse" id="navbarToggler">

                    {/* Liste des liens */}
                    <ul className="navbar-nav ms-auto mb-2 mb-lg-0 text-uppercase gap-4 align-items-lg-center">

                        {/* Génération dynamique des liens */}
                        {links.map((link) => (

                            <li className="nav-item" key={link.to}>

                                <NavLink
                                    to={link.to}
                                    className="nav-link text-light mx-lg-3 survol-menu"

                                    // Style dynamique selon la route active
                                    style={({ isActive }) => ({
                                        fontWeight: isActive ? "bold" : "normal",
                                        textDecoration: isActive ? "underline" : "none",
                                        textDecorationThickness: isActive ? "3px" : "auto",
                                        fontSize: isActive ? "1.1rem" : "1rem",
                                    })}
                                >
                                    {link.label}
                                </NavLink>

                            </li>

                        ))}

                        {/* Lien Contact */}
                        <li className="nav-item d-flex justify-content-lg-center">

                            <NavLink
                                to="/contact"
                                className="btn btn-warning survol-btn px-3 py-2"

                                // Style actif spécifique au bouton
                                style={({ isActive }) => ({
                                    fontWeight: isActive ? "bold" : "normal",
                                    width: "fit-content",
                                    backgroundColor: isActive ? "white" : "#0c3a91",
                                })}
                            >
                                Contact
                            </NavLink>

                        </li>
                        
                    </ul>
 
                </div>

            </div>

        </nav>

    );

};

export default Navigation;