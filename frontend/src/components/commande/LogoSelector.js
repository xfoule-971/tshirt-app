import { API_URL } from "../../services/config";

const LogoSelector = ({ logos, selected, onSelect }) => (

    <div className="row g-3">

        {logos.map(l => (

            <div className="col-6 col-md-4 col-lg-2" key={l.id}>

                <div 
                    className={`card h-100 p-2 text-center border-2 transition-all ${
                        selected?.id === l.id ? "border-success bg-light shadow-sm" : "border-light"
                    }`}
                    onClick={() => onSelect(l)}
                    style={{ cursor: 'pointer' }}
                >
                    
                    <div style={{ height: '100px' }} className="d-flex align-items-center justify-content-center">
                        
                        <img 
                            src={`${API_URL}/uploads/${l.image}`} 
                            alt={l.nom}
                            className="img-fluid" 
                            style={{ maxWidth: '100%', maxHeight: '100%', objectFit: 'contain' }} 
                        
                        />
                    
                    </div>

                    
                    <p className="small mt-2 mb-0 fw-bold text-truncate">{l.nom}</p>
                </div>

            </div>

        ))}

    </div>
    
);

export default LogoSelector;

