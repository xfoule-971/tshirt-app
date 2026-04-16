import { useState, useEffect } from "react";
import { useParams } from "react-router-dom";
import { API_URL } from "../../services/config";

import HeroCard from "../../components/public/HeroCard";
import ProductSelector from "../../components/commande/ProductSelector";
import LogoSelector from "../../components/commande/LogoSelector"; 
import SizeSelector from "../../components/commande/SizeSelector";
import QuantitySelector from "../../components/commande/QuantitySelector";
import CustomerForm from "../../components/commande/CustomerForm";
import PriceSummary from "../../components/commande/PriceSummary";
import SubmitButton from "../../components/commande/SubmitButton";

const Commande = () => {
    // On récupère l'id de l'école depuis l'URL si présent (/commande/5)
    const { ecoleId } = useParams();

    // États pour les données de l'API
    const [produits, setProduits] = useState([]);
    const [logos, setLogos] = useState([]); 
    const [tailles, setTailles] = useState([]);

    // États pour la sélection utilisateur
    const [selectedProduit, setSelectedProduit] = useState(null);
    const [selectedLogo, setSelectedLogo] = useState(null); 
    const [selectedTaille, setSelectedTaille] = useState(null);
    const [quantite, setQuantite] = useState(1);

    // État pour les informations client
    const [client, setClient] = useState({ 
        nom: "", 
        email: "", 
        telephone: "",
        pays: "FR"
    });

    const [total, setTotal] = useState(0);

    // 1. Chargement initial des données
    useEffect(() => {
        const fetchData = async () => {
            try {
                const [p, l, t] = await Promise.all([
                    fetch(`${API_URL}/api/produits`).then(r => r.json()),
                    fetch(`${API_URL}/api/logos`).then(r => r.json()), 
                    fetch(`${API_URL}/api/tailles`).then(r => r.json())
                ]);

                setProduits(p);
                setLogos(l);
                setTailles(t);
                
                // Sélection par défaut
                if (p.length > 0) setSelectedProduit(p[0]);
                if (t.length > 0) setSelectedTaille(t[0]);

                // Gestion du logo imposé ou libre
                if (ecoleId && l.length > 0) {
                    const logoEcole = l.find(item => Number(item.ecole_id) === Number(ecoleId));
                    setSelectedLogo(logoEcole || null);
                } else {
                    setSelectedLogo(null);
                }

            } catch (err) {
                console.error("Erreur de chargement", err);
            }
        };

        fetchData();
    }, [ecoleId]);

    // 2. Calcul automatique du prix total
    useEffect(() => {
        if (!selectedProduit || !selectedTaille) return;

        const prixB = Number(selectedProduit.prix_base) || 0;
        const prixS = Number(selectedTaille.prix_supplement) || 0;
        const qte = Number(quantite) || 1;

        setTotal((prixB + prixS) * qte);
    }, [selectedProduit, selectedTaille, quantite]);

    // 3. Soumission de la commande au Backend
    const handleSubmit = async () => {
        // Validation côté client
        if (!selectedLogo) {
            alert("S'il te plaît, choisis d'abord le logo de ton école !");
            return;
        }

        if (!client.nom.trim() || !client.email.trim() || !client.telephone.trim()) {
            alert("Merci de remplir toutes tes coordonnées (Nom, Email, Téléphone).");
            return;
        }

        try {
            const res = await fetch(`${API_URL}/api/commandes`, {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({
                    client: client,
                    items: [{
                        produit_id: selectedProduit?.id,
                        logo_id: selectedLogo?.id,
                        taille_id: selectedTaille?.id,
                        quantite: Number(quantite)
                    }]
                })
            });

            if (res.ok) {
                alert("Ta commande a bien été reçue ! ✅");

                // --- RESET DU FORMULAIRE ---
                setClient({ nom: "", email: "", telephone: "", pays: "FR" });
                setQuantite(1);
                
                // Si l'école n'était pas imposée par l'URL, on reset le logo
                if (!ecoleId) {
                    setSelectedLogo(null);
                }
                
                // On remet les premiers éléments par défaut
                if (produits.length > 0) setSelectedProduit(produits[0]);
                if (tailles.length > 0) setSelectedTaille(tailles[0]);
                // ----------------------------

            } else {
                const errorData = await res.json();
                alert(`Erreur : ${errorData.message || "Échec de la commande"}`);
            }
        } catch (error) {
            console.error("Erreur lors de l'envoi :", error);
            alert("Le serveur ne répond pas. Vérifie ta connexion.");
        }
    };

    return (
        <>
            <HeroCard
                titre1="Finaliser ta commande"
                titre2="Personnalise ton t-shirt en quelques clics"
                showDashboardLink={false}
            />
            
            <div className="container my-5">
                <div className="bg-success-subtle p-4 rounded-3 shadow-sm border border-success-subtle">
                    
                    {/* Étape 1 : Modèle */}
                    <section className="mb-5">
                        <h3 className="fw-bold mb-3 fs-5 text-uppercase">1. Choisis ton modèle</h3>
                        <ProductSelector 
                            produits={produits}
                            selected={selectedProduit}
                            onSelect={setSelectedProduit}
                        />
                    </section>

                    {/* Étape 2 : Logo */}
                    <section className="mb-5">
                        <h3 className="fw-bold mb-3 fs-5 text-uppercase">2. Ton école</h3>
                        {ecoleId && selectedLogo ? (
                            <div className="row">
                                <div className="col-6 col-md-4 col-lg-2">
                                    <div className="card h-100 p-2 text-center border-success bg-light shadow-sm">
                                        <div style={{ height: '100px' }} className="d-flex align-items-center justify-content-center">
                                            <img 
                                                src={`${API_URL}/uploads/${selectedLogo.image}`} 
                                                alt={selectedLogo.nom} 
                                                style={{ maxWidth: '100%', maxHeight: '100%', objectFit: 'contain' }} 
                                            />
                                        </div>
                                        <p className="mt-2 mb-0 fw-bold small text-success">{selectedLogo.nom}</p>
                                    </div>
                                </div>
                            </div>
                        ) : (
                            <LogoSelector 
                                logos={logos} 
                                selected={selectedLogo} 
                                onSelect={setSelectedLogo} 
                            />
                        )}
                    </section>

                    {/* Étape 3 : Taille & Quantité */}
                    <section className="mb-5">
                        <h3 className="fw-bold mb-3 fs-5 text-uppercase">3. Taille et Quantité</h3>
                        <SizeSelector 
                            tailles={tailles}
                            selected={selectedTaille}
                            onSelect={setSelectedTaille}
                        />
                        <div className="mt-4">
                            <QuantitySelector quantite={quantite} setQuantite={setQuantite} />
                        </div>
                    </section>

                    {/* Étape 4 : Informations Client */}
                    <section className="mb-5">
                        <h3 className="fw-bold mb-3 fs-5 text-uppercase">4. Tes coordonnées</h3>
                        <CustomerForm client={client} setClient={setClient} />
                    </section>
                    
                    <hr className="my-4" />
                    
                    <PriceSummary total={total} />

                    <div className="mt-4 text-end">
                        <SubmitButton onSubmit={handleSubmit} />
                    </div>
                </div>
            </div>
        </>
    );
};

export default Commande;




