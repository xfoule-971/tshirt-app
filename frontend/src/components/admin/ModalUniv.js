import { useState, useEffect, useRef } from "react";
import { API_URL } from "../../services/config";

const ModalUniv = ({ item, endpoint, onClose, onSuccess, fields, withImage = false }) => {
    // On initialise le formulaire avec les valeurs de l'item sélectionné
    const [form, setForm] = useState({});
    const [image, setImage] = useState(null);
    const [preview, setPreview] = useState(null);
    const [loading, setLoading] = useState(false);
    const fileRef = useRef();

    // Remplissage du formulaire quand l'item change
    useEffect(() => {
        if (item) {
            const initial = {};
            fields.forEach(f => {
                initial[f.name] = item[f.name] ?? "";
            });
            setForm(initial);
            // Si l'item a déjà une image, on peut afficher l'existante en preview
            if (withImage && item.image) {
                setPreview(`${API_URL}/uploads/${item.image}`);
            }
        }
    }, [item, fields, withImage]);

    const handleChange = (e) => {
        const { name, value } = e.target;
        setForm(prev => ({ ...prev, [name]: value }));
    };

    const handleImage = (e) => {
        const file = e.target.files[0];
        if (!file) return;
        setImage(file);
        setPreview(URL.createObjectURL(file));
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);

        try {
            const token = localStorage.getItem("token");
            let res;

            if (withImage) {
                const formData = new FormData();
                Object.keys(form).forEach(key => {
                    formData.append(key, form[key]);
                });
                if (image) {
                    formData.append("image", image);
                }

                res = await fetch(`${API_URL}${endpoint}`, {
                    method: "PUT", // Modification
                    headers: { Authorization: `Bearer ${token}` },
                    body: formData
                });
            } else {
                res = await fetch(`${API_URL}${endpoint}`, {
                    method: "PUT",
                    headers: {
                        "Content-Type": "application/json",
                        Authorization: `Bearer ${token}`
                    },
                    body: JSON.stringify(form)
                });
            }

            if (!res.ok) throw new Error("Erreur lors de la modification");

            alert("Modification réussie !");
            onSuccess();
            onClose();
        } catch (err) {
            alert(err.message);
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="modal d-block bg-dark bg-opacity-50" tabIndex="-1">
            <div className="modal-dialog modal-dialog-centered">
                <div className="modal-content shadow-lg border-0">
                    <div className="modal-header">
                        <h5 className="modal-title fw-bold">Modifier l'élément</h5>
                        <button type="button" className="btn-close btn-close-white" onClick={onClose}></button>
                    </div>
                    
                    <form onSubmit={handleSubmit}>
                        <div className="modal-body p-4">
                            {fields.map((f, i) => (
                                <div key={i} className="mb-3">
                                    <label className="form-label small fw-bold text-uppercase text-muted">{f.placeholder}</label>
                                    
                                    {f.type === "select" ? (
                                        <select
                                            name={f.name}
                                            className="form-control"
                                            value={form[f.name] ?? ""}
                                            onChange={handleChange}
                                            required={f.required}
                                        >
                                            <option value="" disabled hidden>Choisir...</option>
                                            {f.options && f.options.map(opt => (
                                                <option key={opt.value} value={opt.value}>
                                                    {opt.label}
                                                </option>
                                            ))}
                                        </select>
                                    ) : (
                                        <input
                                            type={f.type || "text"}
                                            name={f.name}
                                            className="form-control"
                                            value={form[f.name] ?? ""}
                                            onChange={handleChange}
                                            required={f.required}
                                        />
                                    )}
                                </div>
                            ))}

                            {withImage && (
                                <div className="mb-3">
                                    <label className="form-label small fw-bold text-uppercase text-muted">Image (Optionnel)</label>
                                    <input type="file" className="form-control" onChange={handleImage} ref={fileRef} />
                                    {preview && (
                                        <div className="text-center mt-3">
                                            <img src={preview} alt="preview" className="rounded shadow-sm" style={{ maxHeight: "120px", objectFit: "cover" }} />
                                        </div>
                                    )}
                                </div>
                            )}
                        </div>
                        
                        <div className="modal-footer bg-light">
                            <button type="button" className="btn btn-secondary" onClick={onClose}>Annuler</button>
                            <button type="submit" className="btn btn-success px-4 fw-bold" disabled={loading}>
                                {loading ? "Enregistrement..." : "Enregistrer les modifications"}
                            </button>
                        </div>
                    </form>
                </div>
            </div>
        </div>
    );
};

export default ModalUniv;
