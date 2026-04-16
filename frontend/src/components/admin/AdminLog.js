import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { API_URL } from "../../services/config";

const AdminLog = () => {

    const [identifiant, setIdentifiant] = useState("");
    const [password, setPassword] = useState("");
    const [loading, setLoading] = useState(false);

    const navigate = useNavigate();

    const handleLogin = async (e) => {

        e.preventDefault();
        setLoading(true);

        try {

            const res = await fetch(`${API_URL}/api/auth/login`, {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ identifiant, password })
            });

            const data = await res.json();

            if (!res.ok) {
                throw new Error(data.message || "Erreur serveur");
            }

            // TOKEN
            localStorage.setItem("token", data.token);

            // REDIRECTION
            navigate("/admin/dashboard");

        } catch (err) {

            console.error(err);
            alert(err.message);

        } finally {

            setLoading(false);

        }
    };

    return (

        <div className="container col-12 col-md-4 text-center my-5 p-4">

            <form onSubmit={handleLogin}>

                <input
                    type="text"
                    className="form-control mb-3"
                    placeholder="Identifiant"
                    value={identifiant}
                    onChange={(e) => setIdentifiant(e.target.value)}
                    required
                />

                <input
                    type="password"
                    className="form-control mb-3"
                    placeholder="Mot de passe"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    required
                />

                <button className="btn btn-success w-100 text-light fw-bold" disabled={loading}>
                    {loading ? "Connexion..." : "Se connecter"}
                </button>

            </form>

        </div>

    );
    
};

export default AdminLog;