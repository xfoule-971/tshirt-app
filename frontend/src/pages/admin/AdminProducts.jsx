import { useState, useEffect, useCallback } from "react";
import { useNavigate } from "react-router-dom";
import { API_URL } from "../../services/config";
import { authFetch } from "../../services/authFetch";

import AdminHeroCard from "../../components/admin/AdminHerocard";
import FormUniv from "../../components/admin/FormUniv";
import TableUniv from "../../components/admin/TableUniv";
import ModalUniv from "../../components/admin/ModalUniv";

const AdminProducts = () => {

    const navigate = useNavigate();

    const [data, setData] = useState([]);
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
    const fetchData = useCallback(async () => {

        setLoading(true);

        try {

            const res = await authFetch("/api/produits");

            if (!res) return;

            const json = await res.json();

            const finalData = json.data || json || [];

            setData(Array.isArray(finalData) ? finalData : []);

        } catch (err) {

            console.error("Erreur fetch produits :", err);
            setData([]);

        } finally {

            setLoading(false);

        }

    }, []);

    useEffect(() => {
        fetchData();
    }, [fetchData]);

    /**
     * DELETE (SÉCURISÉ)
     */
    const handleDelete = async (id) => {

        if (!window.confirm("Supprimer ce t-shirt ?")) return;

        try {

            const res = await authFetch(`/api/admin/produits/${id}`, {
                method: "DELETE"
            });

            if (!res) return;

            const result = await res.json();

            if (result.success) {

                fetchData();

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
                titre1="Gestion des t-shirts" 
                showDashboardLink={true}
            />

            <section className="container my-5 p-3">

                <div className="row g-4">

                    {/* Formulaire */}
                    <FormUniv
                        endpoint="/api/admin/produits"
                        onSuccess={fetchData}
                        withImage={true}
                        fields={[

                            {
                                name: "nom",
                                placeholder: "Nom du t-shirt",
                                required: true
                            },
                            {
                                name: "prix_base",
                                type: "number",
                                step:"0.01",
                                min:"0",
                                placeholder: "Tarif (€)",
                                required: true,
                                defaultValue: 0
                            }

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
                                                    width: 60,
                                                    height: 60,
                                                    objectFit: "cover"
                                                }}
                                                onError={(e) => { e.target.src = "/no-image.jpg"; }}
                                            />

                                        );

                                    }
                                },

                                { key: "prix_base", label: "Tarif" }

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
                        onSuccess={fetchData}
                        withImage={true}
                        fields={[

                            {
                                name: "nom",
                                placeholder: "Nom du t-shirt",
                                required: true
                            },
                            {
                                name: "prix_base",
                                type: "number",
                                step:"0.01",
                                min:"0",
                                placeholder: "Tarif (€)",
                                required: true,
                                defaultValue: 0
                            }

                        ]}

                    />

                )}

            </section>

        </>

    );

};

export default AdminProducts;