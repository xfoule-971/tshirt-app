import { useState, useEffect, useRef } from "react";
import { API_URL } from "../../services/config";

const ModalUniv = ({ item, endpoint, onClose, onSuccess, fields, withImage = false }) => {

    const [form, setForm] = useState({});
    const [image, setImage] = useState(null);
    const [preview, setPreview] = useState(null);
    const [loading, setLoading] = useState(false);
    const fileRef = useRef();

    useEffect(() => {

        if (item) {

            const initial = {};
            fields.forEach(f => { initial[f.name] = item[f.name] ?? ""; });
            setForm(initial);
            if (withImage && item.image) setPreview(`${API_URL}/uploads/${item.image}`);

        }

    }, [item, fields, withImage]);

    const handleChange = (e) => {

        const { name, value } = e.target;
        setForm(prev => ({ ...prev, [name]: value }));

    };

    const handleSubmit = async (e) => {

        e.preventDefault();
        setLoading(true);

        try {
            const token = localStorage.getItem("token");
            // CONSTRUCTION DE L'URL : On ajoute l'ID à la fin
            const fullUrl = `${API_URL}${endpoint}/${item.id}`;

            let res;

            if (withImage) {

                const formData = new FormData();
                Object.keys(form).forEach(key => formData.append(key, form[key]));
                if (image) formData.append("image", image);

                res = await fetch(fullUrl, {

                    method: "PUT",
                    headers: { "Authorization": `Bearer ${token}` },
                    body: formData
                
                });

            } else {

                res = await fetch(fullUrl, {

                    method: "PUT",
                    headers: {
                        "Content-Type": "application/json",
                        "Authorization": `Bearer ${token}`
                    },
                    body: JSON.stringify(form)
                
                });

            }

            if (!res.ok) throw new Error("Erreur lors de la modification (Vérifiez la route)");

            alert("Réussi !");
            onSuccess();
            onClose();

        } catch (err) {

            alert(err.message);

        } finally {

            setLoading(false);

        }

    };

    return (

        <div className="modal d-block bg-dark bg-opacity-50" style={{ zIndex: 1050 }}>
            
            <div className="modal-dialog modal-dialog-centered">
                
                <div className="modal-content shadow border-0">
                    
                    <div className="modal-header bg-dark text-white">
                        
                        <h5 className="modal-title">Modifier l'élément</h5>
                        
                        <button type="button" className="btn-close btn-close-white" onClick={onClose}></button>
                    
                    </div>
                    
                    <form onSubmit={handleSubmit}>
                        
                        <div className="modal-body p-4">
                            
                            {fields.map((f, i) => (
                                <div key={i} className="mb-3">

                                    <label className="form-label small fw-bold text-muted text-uppercase">{f.placeholder}</label>
                                    
                                    {f.type === "select" ? (

                                        <select name={f.name} className="form-control" value={form[f.name] ?? ""} onChange={handleChange}>
                                            {f.options.map(opt => <option key={opt.value} value={opt.value}>{opt.label}</option>)}
                                        </select>

                                    ) : (

                                        <input type={f.type || "text"} name={f.name} className="form-control" value={form[f.name] ?? ""} onChange={handleChange} required={f.required} />
                                    
                                    )}
                                </div>

                            ))}

                        </div>

                        <div className="modal-footer bg-light">
                            
                            <button type="button" className="btn btn-secondary" onClick={onClose}>Annuler</button>

                            <button type="submit" className="btn btn-success" disabled={loading}>
                                {loading ? "Enregistrement..." : "Enregistrer"}
                            </button>

                        </div>

                    </form>

                </div>

            </div>

        </div>

    );
    
};

export default ModalUniv;


