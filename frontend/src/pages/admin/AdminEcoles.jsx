import { useState, useEffect, useCallback } from "react";
import { useNavigate } from "react-router-dom";
import { authFetch } from "../../services/authFetch";

import AdminHeroCard from "../../components/admin/AdminHerocard";
import FormUniv from "../../components/admin/FormUniv";
import TableUniv from "../../components/admin/TableUniv";
import ModalUniv from "../../components/admin/ModalUniv";

const AdminEcoles = () => {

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

            const res = await authFetch("/api/ecoles");

            if (!res) return;

            const json = await res.json();

            const finalData = json.data || json || [];

            setData(Array.isArray(finalData) ? finalData : []);

        } catch (err) {

            console.error("Erreur fetch ecoles :", err);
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

        if (!window.confirm("Supprimer cet école ?")) return;

        try {

            const res = await authFetch(`/api/admin/ecoles/${id}`, {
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
                titre1="Gestion des écoles" 
                showDashboardLink={true}
            />

            <section className="container my-5 p-3">

                <div className="row g-4">

                    {/* Formulaire */}
                    <FormUniv
                        endpoint="/api/admin/ecoles"
                        onSuccess={fetchData}
                        fields={[

                            {
                                name: "nom",
                                placeholder: "Nom de l'école",
                                required: true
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

                                { key: "nom", label: "Nom de l'école" }

                            ]}
                        />

                    )}

                </div>

                {/* Modal */}
                {selected && (

                    <ModalUniv
                        item={selected}
                        endpoint={`/api/admin/ecoles/${selected.id}`}
                        onClose={() => setSelected(null)}
                        onSuccess={fetchData}
                        fields={[

                            {
                                name: "nom",
                                placeholder: "Nom du l'école",
                                required: true
                            },

                        ]}

                    />

                )}

            </section>

        </>

    );

};

export default AdminEcoles;