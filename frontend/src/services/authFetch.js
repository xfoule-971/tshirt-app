import { API_URL } from "./config";
import { jwtDecode } from "jwt-decode";

export const authFetch = async (url, options = {}) => {
    
    const token = localStorage.getItem("token");

    /**
     * PAS DE TOKEN
     */
    if (!token) {

        handleLogout("Connexion requise.");
        return null;

    }

    /**
     * TOKEN EXPIRÉ OU INVALIDE
     */
    try {

        const decoded = jwtDecode(token);
        const currentTime = Date.now() / 1000;

        if (decoded.exp < currentTime) {

            console.warn("Session expirée détectée au clic");

            handleLogout("Session expirée, reconnecte-toi.");
            return null;

        }

    } catch (error) {

        console.error("Token invalide :", error);

        handleLogout("Session invalide, reconnexion obligatoire.");
        return null;

    }

    /**
     * HEADERS SÉCURISÉS (sécurisation appel API)
     */
    const headers = {
        ...options.headers,
        Authorization: `Bearer ${token}`
    };

    if (!(options.body instanceof FormData)) {
        headers["Content-Type"] = "application/json";
    }

    /**
     * REQUÊTE BACKEND
     */
    try {

        const res = await fetch(`${API_URL}${url}`, {
            ...options,
            headers
        });

        /**
         * BACKEND REFUSE (401)
         */
        if (res.status === 401) {

            handleLogout("Session invalide côté serveur.");
            return null;

        }

        return res;

    } catch (err) {

        console.error("Erreur réseau:", err);
        throw err;

    }
};

/**
 * LOGOUT CENTRALISÉ
 */
const handleLogout = (message) => {

    alert(message);

    localStorage.removeItem("token");

    window.location.href = "/admin/login";

    throw new Error("SESSION_EXPIRED");

};