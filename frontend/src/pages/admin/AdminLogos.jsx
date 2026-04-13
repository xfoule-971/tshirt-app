import { useState, useEffect, useCallback } from "react";
import { useNavigate } from "react-router-dom";
import { API_URL } from "../../services/config";
import { authFetch } from "../../services/authFetch";

import AdminHeroCard from "../../components/admin/AdminHerocard";
import FormUniv from "../../components/admin/FormUniv";
import TableUniv from "../../components/admin/TableUniv";
import ModalUniv from "../../components/admin/ModalUniv";

const AdminLogos = () => {

    const navigate = useNavigate();

    const [data, setData] = useState([]);
    const [ecoles, setEcoles] = useState([]);
    const [selected, setSelected] = useState(null);
    const [loading, setLoading] = useState(true);

    /**
     * AUTH
     */
    useEffect(() => {

        const token = localStorage.getItem("token");

        if (!token) {

            navigate("/admin/login");
            
        }

    }, [navigate]);

    /**
     * FETCH DATA (SÉCURISÉ)
     */
    const fetchAll = useCallback(async () => {
    
        setLoading(true);

        try {

            const [resL, resE] = await Promise.all([

                authFetch(`/api/logos`),
                authFetch(`/api/ecoles`),

            ]);

            if (!resL || !resE) return;

            const [l, e] = await Promise.all([

                resL.json(),
                resE.json(),

            ]);

            setData(Array.isArray(l) ? l : l.data || []);
            setEcoles(Array.isArray(e) ? e : e.data || []);

        } catch (err) {

            console.error("Erreur fetch oeuvres :", err);
            setData([]);

        } finally {

            setLoading(false);

        }

    }, []);

    useEffect(() => {

        fetchAll();

    }, [fetchAll]);

    /**
     * DELETE (SÉCURISÉ)
     */
    const handleDelete = async (id) => {

        if (!window.confirm("Supprimer ce logo ?")) return;

        try {

            const res = await authFetch(`/api/admin/logos/${id}`, {
                method: "DELETE"
            });

            if (!res) return;

            const result = await res.json();

            if (result.success) {

                fetchAll();

            } else {

                alert(result.message || "Erreur suppression");

            }

        } catch (err) {

            console.error(err);
            alert("Erreur serveur");

        }

    };

    /**
     * EDIT
     */
    const handleEdit = (item) => {

        setSelected(item);

    };

    return (

        <>

            <AdminHeroCard 
                titre1="Gestion des logos" 
                showDashboardLink={true}
            />

            <section className="container my-5 p-3">

                <div className="row g-4">

                    {/* Formulaire */}
                    <FormUniv
                        endpoint="/api/admin/logos"
                        onSuccess={fetchAll}
                        withImage={true}
                        fields={[

                            {
                                name: "nom",
                                placeholder: "Nom du logo",
                                required: true
                            },
                            {
                                name: "ecole_id",
                                type: "select",
                                placeholder: "Nom de l'école",
                                defaultValue: "",
                                options: ecoles.map(e => ({ value: String(e.id), label: e.nom })),
                                
                            },

                        ]}
                    />

                    {/* Tableau */}
                    {loading ? (

                        <div className="text-center py-5">

                            <div className="spinner-border text-warning"></div>
                        
                        </div>

                    ) : (

                        <TableUniv
                            data={data}
                            onEdit={handleEdit}
                            onDelete={handleDelete}
                            columns={[
                                {
                                    key: "image",
                                    label: "Image",
                                    render: (c) => {
                                        
                                        const imageUrl = c.image
                                            ? `${API_URL}/uploads/${c.image}`
                                            : "/no-image.png";

                                        return (

                                            <img
                                                src={imageUrl}
                                                alt={c.nom}
                                                style={{
                                                    width: 110,
                                                    height: 60,
                                                    objectFit: "cover"
                                                }}
                                                onError={(e) => { e.target.src = "/no-image.png"; }}
                                            />

                                        );

                                    }
                                },
                                {
                                    key: "ecole_id",
                                    label: "Nom de l'école",
                                    render: (o) =>
                                        ecoles.find(c => c.id === o.ecole_id)?.nom || "—"
                                },

                            ]}
                        />

                    )}

                </div>

                {/* Modal */}
                {selected && (

                    <ModalUniv
                        item={selected}
                        endpoint={`/api/admin/produits/${selected.id}`}
                        onClose={() => setSelected(null)}
                        onSuccess={fetchAll}
                        withImage={true}
                        fields={[

                            {
                                name: "nom",
                                placeholder: "Nom du t-shirt",
                                required: true
                            },
                            {
                                name: "ecole_id",
                                type: "select",
                                options: ecoles.map(e => ({ value: e.id, label: e.nom })),
                                placeholder: "Nom de l'école"
                            }

                        ]}

                    />

                )}

            </section>

        </>

    );

};

export default AdminLogos;