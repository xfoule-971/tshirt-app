import { API_URL } from "../../services/config";

const ProductSelector = ({ produits, selected, onSelect }) => (

    <>
        <h3 className="fw-bold mb-3 fs-5">T-shirt</h3>

        {/* g-3 ajoute du "gutter" (espace) entre les colonnes pour qu'elles ne soient pas collées */}
        <div className="row mb-4 g-3">

            {produits.map(p => (
                <div className="col-6 col-md-4 col-lg-3" key={p.id}>

                    <div 
                        className={`card h-100 p-2 text-center shadow-sm ${
                            selected?.id === p.id ? "border-success border-2" : ""
                        }`}
                        onClick={() => onSelect(p)}
                        style={{ cursor: 'pointer' }}
                    >
                        
                        {/* Container pour forcer la même taille d'image */}
                        <div style={{ height: '150px', overflow: 'hidden' }} className="d-flex align-items-center justify-content-center bg-light rounded">
                            
                            <img 
                                src={`${API_URL}/uploads/${p.image}`} 
                                alt={p.nom} 
                                className="img-fluid"
                                style={{ maxHeight: '100%', objectFit: 'contain' }}
                            
                            />

                        </div>

                        <div className="card-body px-0 pb-0">

                            <p className="mb-1 text-truncate">{p.nom}</p>

                            <strong className="text-dark">{p.prix_base} €</strong>

                        </div>

                    </div>

                </div>

            ))}

        </div>

    </>
    
);

export default ProductSelector;