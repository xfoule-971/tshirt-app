import { useState, useEffect, useCallback } from "react";
import { useNavigate } from "react-router-dom";
import { authFetch } from "../../services/authFetch";
import { API_URL } from "../../services/config";

import AdminHeroCard from "../../components/admin/AdminHerocard";
import TableUniv from "../../components/admin/TableUniv";
import ModalUniv from "../../components/admin/ModalUniv";

const AdminCommandes = () => {

    const navigate = useNavigate();

    const [data, setData] = useState([]);
    const [selected, setSelected] = useState(null);
    const [loading, setLoading] = useState(true);

    /**
     * =========================
     * AUTH CHECK
     * =========================
     */
    useEffect(() => {

        const token = localStorage.getItem("token");

        if (!token) {

            navigate("/admin/login");

        }

    }, [navigate]);

    /**
     * =========================
     * FETCH COMMANDES (SECURISE)
     * =========================
     */
    const fetchCommandes = useCallback(async () => {

        setLoading(true);

        try {

            const res = await authFetch(`/api/admin/commandes`);

            if (!res) return;

            const result = await res.json();

            // Sécurisation du format
            const finalData = Array.isArray(result) ? result : result.data || [];

            setData(finalData);

        } catch (err) {

            console.error("Erreur fetch commandes :", err);
            setData([]);

        } finally {

            setLoading(false);

        }

    }, []);

    useEffect(() => {

        fetchCommandes();

    }, [fetchCommandes]);

    /**
     * =========================
     * DELETE COMMANDE
     * =========================
     */
    const handleDelete = async (id) => {

        if (!window.confirm("Supprimer cette commande et ses articles ?")) return;

        try {

            const res = await authFetch(`/api/admin/commandes/${id}`, {
                method: "DELETE"
            });

            if (res && res.ok) {

                fetchCommandes();

            }

        } catch (err) {

            console.error(err);
            alert("Erreur lors de la suppression");

        }

    };

    /**
     * =========================
     * EDIT (OUVRIR MODAL)
     * =========================
     */
    const handleEdit = (item) => {

        setSelected(item);

    };

    return (

        <>

            {/* HERO ADMIN */}
            <AdminHeroCard 
                titre1="Gestion des Commandes" 
                titre2="Suivi des ventes et clients"
                showDashboardLink={true}
            />

            <section className="container my-5 p-3">

                {/* LOADING */}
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

                            /**
                             * NUMERO COMMANDE
                             */
                            {
                                key: "id",
                                label: "N°",
                                render: (c) => <strong>#{c.id}</strong>
                            },

                            /**
                             * CLIENT
                             */
                            {
                                key: "client_nom",
                                label: "Client",
                                render: (c) => (

                                    <div>
                                        <div className="fw-bold">{c.client_nom}</div>
                                        <small className="text-muted">{c.client_tel}</small>
                                    </div>

                                )
                            },

                            /**
                             * COMMANDE (IMAGES + DETAILS)
                             */
                            {
                                key: "items",
                                label: "Commande",
                                render: (c) => {

                                    if (!c.items) return "—";

                                    const list = c.items.split("||");

                                    return (
                                        <div>

                                            {list.map((item, i) => {

                                                const [nom, image, qty, taille] = item.split("|");

                                                return (

                                                    <div 
                                                        key={i} 
                                                        className="d-flex align-items-center mb-2"
                                                    >

                                                        {/* IMAGE PRODUIT */}
                                                        <img
                                                            src={`${API_URL}/uploads/${image}`}
                                                            alt={nom}
                                                            style={{
                                                                width: 45,
                                                                height: 45,
                                                                objectFit: "cover",
                                                                borderRadius: "6px",
                                                                marginRight: "10px"
                                                            }}
                                                            onError={(e) => {
                                                                e.target.src = "/no-image.jpg";
                                                            }}
                                                        />

                                                        {/* INFOS PRODUIT */}
                                                        <div className="small">

                                                            <div className="fw-bold">
                                                                {nom}
                                                            </div>

                                                            <div className="text-muted">
                                                                x{qty} • {taille}
                                                            </div>

                                                        </div>

                                                    </div>

                                                );

                                            })}

                                        </div>
                                    );
                                }
                            },

                            /**
                             * TOTAL
                             */
                            {
                                key: "total",
                                label: "Total",
                                render: (c) => (
                                    <span className="fw-bold">
                                        {Number(c.total).toFixed(2)} €
                                    </span>
                                )
                            },

                            /**
                             * STATUT
                             */
                            {
                                key: "statut",
                                label: "État",
                                render: (c) => {

                                    const badges = {
                                        en_attente: "bg-warning text-dark",
                                        en_preparation: "bg-info text-white",
                                        pret: "bg-primary text-white",
                                        livre: "bg-success text-white"
                                    };

                                    return (
                                        <span className={`badge ${badges[c.statut] || "bg-dark"}`}>
                                            {c.statut.replace("_", " ").toUpperCase()}
                                        </span>
                                    );
                                }
                            }

                        ]}
                    />

                )}

                {/* =========================
                    MODAL EDIT STATUT
                ========================= */}
                {selected && (

                    <ModalUniv
                        item={selected}
                        endpoint={`/api/admin/commandes/${selected.id}`}
                        onClose={() => setSelected(null)}
                        onSuccess={fetchCommandes}

                        fields={[

                            {
                                name: "statut",
                                type: "select",
                                placeholder: "Changer l'état de la commande",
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
