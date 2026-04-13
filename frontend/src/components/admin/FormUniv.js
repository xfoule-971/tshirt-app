import { useState, useRef, useEffect } from "react";
import { API_URL } from "../../services/config";

const FormUniv = ({ endpoint, fields, onSuccess, withImage = false }) => {

    const initForm = () => {
        const initial = {};
        fields.forEach(f => {
            initial[f.name] = f.defaultValue ?? "";
        });
        return initial;
    };

    const [form, setForm] = useState(initForm());
    const [image, setImage] = useState(null);
    const [preview, setPreview] = useState(null);
    const [loading, setLoading] = useState(false);

    const fileRef = useRef();

    /**
     * CLEAN PREVIEW MEMORY
     */
    useEffect(() => {
        return () => {
            if (preview) URL.revokeObjectURL(preview);
        };
    }, [preview]);

    /**
     * INPUT CHANGE
     */
    const handleChange = (e) => {
        const { name, value } = e.target;
        setForm(prev => ({
            ...prev,
            [name]: value
        }));
    };

    /**
     * IMAGE
     */
    const handleImage = (e) => {
        const file = e.target.files[0];
        if (!file) return;

        setImage(file);
        setPreview(URL.createObjectURL(file));
    };

    /**
     * RESET
     */
    const resetForm = () => {
        setForm(initForm());
        setImage(null);
        setPreview(null);
        if (fileRef.current) {
            fileRef.current.value = "";
        }
    };

    /**
     * SUBMIT
     */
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
                    method: "POST",
                    headers: {
                        Authorization: `Bearer ${token}`
                    },
                    body: formData
                });

            } else {
                res = await fetch(`${API_URL}${endpoint}`, {
                    method: "POST",
                    headers: {
                        "Content-Type": "application/json",
                        Authorization: `Bearer ${token}`
                    },
                    body: JSON.stringify(form)
                });
            }

            const result = await res.json();

            if (!res.ok) {
                throw new Error(result.message || "Erreur serveur");
            }

            alert("Ajout réussi");
            resetForm();
            onSuccess();

        } catch (err) {
            console.error(err);
            alert(err.message || "Erreur serveur");
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="card p-4 shadow-sm bg-light">
            <div>
                <h3 className="fw-bold d-inline-block border-bottom border-4 border-dark pb-2 mb-5">
                    Ajouter
                </h3>
            </div>

            <form onSubmit={handleSubmit}>
                {fields.map((f, i) => (
                    <div key={i} className="mb-3">
                        {/* On utilise une ternaire pour choisir entre SELECT ou INPUT classique */}
                        {f.type === "select" ? (
                            <select
                                name={f.name}
                                className="form-control"
                                value={form[f.name] ?? ""}
                                onChange={handleChange}
                                required={f.required}
                            >
                                <option value="">{f.placeholder || "Choisir..."}</option>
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
                                placeholder={f.placeholder}
                                className="form-control"
                                value={form[f.name] ?? ""}
                                onChange={handleChange}
                                required={f.required}
                                step={f.step}
                                min={f.min}
                            />
                        )}
                    </div>
                ))}

                {withImage && (
                    <div className="mb-3 text-center">
                        <input
                            type="file"
                            ref={fileRef}
                            className="form-control"
                            onChange={handleImage}
                            required={withImage}
                        />
                        {preview && (
                            <img
                                src={preview}
                                alt="preview"
                                className="mt-2"
                                style={{ maxHeight: "150px", objectFit: "cover" }}
                            />
                        )}
                    </div>
                )}

                <button
                    className="btn btn-success w-100 text-light fw-bold"
                    disabled={loading}
                >
                    {loading ? "Envoi..." : "Ajouter"}
                </button>
            </form>
        </div>
    );
};

export default FormUniv;
