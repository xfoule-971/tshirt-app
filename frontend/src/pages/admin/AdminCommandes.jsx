import { useState, useEffect, useCallback } from "react";
import { useNavigate } from "react-router-dom";
import { authFetch } from "../../services/authFetch";

import AdminHeroCard from "../../components/admin/AdminHerocard";
import TableUniv from "../../components/admin/TableUniv";
import ModalUniv from "../../components/admin/ModalUniv";

const AdminCommandes = () => {
    const navigate = useNavigate();
    const [data, setData] = useState([]);
    const [selected, setSelected] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const token = localStorage.getItem("token");
        if (!token) navigate("/admin/login");
    }, [navigate]);

    const fetchCommandes = useCallback(async () => {
        setLoading(true);
        try {
            const res = await authFetch(`/api/admin/commandes`);
            if (!res) return;
            const result = await res.json();
            const finalData = Array.isArray(result) ? result : result.data || [];
            setData(finalData);
        } catch (err) {
            console.error("Erreur fetch :", err);
            setData([]);
        } finally {
            setLoading(false);
        }
    }, []);

    useEffect(() => {
        fetchCommandes();
    }, [fetchCommandes]);

    const handleDelete = async (id) => {
        if (!window.confirm("Supprimer cette commande ?")) return;
        try {
            const res = await authFetch(`/api/admin/commandes/${id}`, { method: "DELETE" });
            if (res && res.ok) fetchCommandes();
        } catch (err) { console.error(err); }
    };

    const handleEdit = (item) => { setSelected(item); };

    return (
        <>
            <AdminHeroCard titre1="Gestion des Commandes" titre2="Suivi des ventes" showDashboardLink={true} />
            <section className="container my-5 p-3">
                {loading ? (
                    <div className="text-center py-5"><div className="spinner-border text-warning"></div></div>
                ) : (
                    <TableUniv
                        data={data}
                        onEdit={handleEdit}
                        onDelete={handleDelete}
                        columns={[
                            { key: "id", label: "N°", render: (c) => <strong>#{c.id}</strong> },
                            { key: "client_nom", label: "Client", render: (c) => (
                                <div><div className="fw-bold">{c.client_nom}</div><small>{c.client_tel}</small></div>
                            )},
                            { key: "total", label: "Total", render: (c) => <span>{Number(c.total).toFixed(2)} €</span> },
                            
                            /**
                             * ÉTAT AVEC COULEURS DYNAMIQUES
                             */
                            { 
                                key: "statut", 
                                label: "État", 
                                render: (c) => {
                                    // Définition des classes Bootstrap selon le statut
                                    const statusConfig = {
                                        en_attente: "bg-warning text-dark", // Jaune
                                        en_preparation: "bg-info text-white", // Bleu clair
                                        pret: "bg-primary text-white", // Bleu foncé
                                        livre: "bg-success text-white" // Vert
                                    };

                                    const badgeClass = statusConfig[c.statut] || "bg-secondary text-white";
                                    const label = c.statut.replace("_", " ").toUpperCase();

                                    return (
                                        <span className={`badge ${badgeClass} px-3 py-2 shadow-sm`}>
                                            {label}
                                        </span>
                                    );
                                } 
                            }
                        ]}
                    />
                )}

                {selected && (
                    <ModalUniv
                        item={selected}
                        endpoint="/api/admin/commandes"
                        onClose={() => setSelected(null)}
                        onSuccess={fetchCommandes}
                        fields={[
                            {
                                name: "statut",
                                type: "select",
                                placeholder: "Changer l'état",
                                options: [
                                    { value: "en_attente", label: "En attente" },
                                    { value: "en_preparation", label: "En préparation" },
                                    { value: "pret", label: "Prêt" },
                                    { value: "livre", label: "Livré" }
                                ],
                                required: true
                            }
                        ]}
                    />
                )}
            </section>
        </>
    );
};

export default AdminCommandes;

