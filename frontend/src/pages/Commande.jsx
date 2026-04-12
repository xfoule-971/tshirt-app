import { useState, useEffect } from "react";
import { useParams } from "react-router-dom";
import { API_URL } from "../services/config";

import HeroCard from "../components/HeroCard";
import ProductSelector from "../components/commande/ProductSelector";
import LogoSelector from "../components/commande/LogoSelector"; 
import SizeSelector from "../components/commande/SizeSelector";
import QuantitySelector from "../components/commande/QuantitySelector";
import CustomerForm from "../components/commande/CustomerForm";
import PriceSummary from "../components/commande/PriceSummary";
import SubmitButton from "../components/commande/SubmitButton";

const Commande = () => {

    // On récupère l'id de l'école depuis l'URL (ID optionnel avec :ecoleId?)
    const { ecoleId } = useParams();

    const [produits, setProduits] = useState([]);
    const [logos, setLogos] = useState([]); 
    const [tailles, setTailles] = useState([]);

    const [selectedProduit, setSelectedProduit] = useState(null);
    const [selectedLogo, setSelectedLogo] = useState(null); 
    const [selectedTaille, setSelectedTaille] = useState(null);
    const [quantite, setQuantite] = useState(1);

    const [client, setClient] = useState({ nom: "", telephone: "" });

    const [total, setTotal] = useState(0);

    // FETCH
    useEffect(() => {

        const fetchData = async () => {
            try {
                // On récupère TOUT (Produits, Logos, Tailles) pour être prêt dans tous les cas
                const [p, l, t] = await Promise.all([
                    fetch(`${API_URL}/api/produits`).then(r => r.json()),
                    fetch(`${API_URL}/api/logos`).then(r => r.json()), 
                    fetch(`${API_URL}/api/tailles`).then(r => r.json())
                ]);

                setProduits(p);
                setLogos(l);
                setTailles(t);
                
                // Pré-sélection par défaut pour les calculs (Produit et Taille)
                if (p.length > 0) setSelectedProduit(p[0]);
                if (t.length > 0) setSelectedTaille(t[0]);

                // LOGIQUE DE VERROUILLAGE :
                // Si on a un ecoleId (Venu de l'accueil), on cherche et on fixe le logo
                if (ecoleId && l.length > 0) {
                    const logoEcole = l.find(item => item.ecole_id === ecoleId);
                    setSelectedLogo(logoEcole || null);
                } 
                // Sinon (Venu de la Navbar), selectedLogo reste null pour forcer le choix
                else {
                    setSelectedLogo(null);
                }

            } catch (err) {
                console.error("Erreur de chargement", err);
            }
        };

        fetchData();

    }, [ecoleId]);

    // CALCUL PRIX
    useEffect(() => {

        if (!selectedProduit || !selectedTaille) return;

        // Number() pour éviter le bug du NaN
        const prixB = Number(selectedProduit.prix_base) || 0;
        const prixS = Number(selectedTaille.prix_supplement) || 0;
        const qte = Number(quantite) || 1;

        setTotal((prixB + prixS) * qte);

    }, [selectedProduit, selectedTaille, quantite]);

    // SUBMIT
    const handleSubmit = async () => {

        if (!selectedLogo) {
            alert("S'il te plaît, choisis d'abord le logo de ton école !");
            return;
        }

        const res = await fetch(`${API_URL}/api/commandes`, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
                client,
                items: [{
                    produit_id: selectedProduit?.id,
                    logo_id: selectedLogo?.id,
                    taille_id: selectedTaille?.id,
                    quantite
                }]
            })
        });

        if (res.ok) alert("Commande envoyée ✅");
    };

    return (
        <>
            <HeroCard
                titre1="Finaliser votre commande"
                titre2="Personnalise ton t-shirt"
                showButtonLink= {false}
            />
            
            <div className="container my-5">

                <div className="bg-success-subtle p-4 rounded-2">
                    {/* Choix du Produit */}
                    <ProductSelector 
                        produits={produits}
                        selected={selectedProduit}
                        onSelect={setSelectedProduit}
                    />

                    {/* Choix du Logo : Verrouillé si ecoleId existe, sinon Grille de choix */}
                    <div className="mb-4">
                        <h3 className="fw-bold mb-3 fs-5">LOGO</h3>
                        {ecoleId && selectedLogo ? (
                            /* CAS VERROUILLÉ (Venu de l'accueil) */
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
                            /* CAS LIBRE (Venu de la Navbar) */
                            <LogoSelector 
                                logos={logos} 
                                selected={selectedLogo} 
                                onSelect={setSelectedLogo} 
                            />
                        )}
                    </div>

                    {/* Choix de la Taille */}
                    <SizeSelector 
                        tailles={tailles}
                        selected={selectedTaille}
                        onSelect={setSelectedTaille}
                    />

                    <QuantitySelector quantite={quantite} setQuantite={setQuantite} />
                    
                    <CustomerForm client={client} setClient={setClient} />
                    
                    <PriceSummary total={total} />

                    <SubmitButton onSubmit={handleSubmit} />
                </div>
            </div>
        </>
    );
};

export default Commande;
